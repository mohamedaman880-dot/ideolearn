import crypto from "node:crypto";
import { Router, Request, Response, NextFunction } from "express";
import { Prisma } from "@prisma/client";
import multer from "multer";
import { z } from "zod";
import { env } from "../../config/env";
import { prisma } from "../../lib/prisma";
import { supabase } from "../../lib/supabase";
import { requireAuth, getAuthenticatedAdmin } from "../../middleware/requireAuth";
import { validate, ValidatedData } from "../../middleware/validate";
import { AppError } from "../../utils/AppError";
import { recordAuditLog } from "../../utils/auditLog";

export const adminMediaRouter = Router();
adminMediaRouter.use(requireAuth);

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/svg+xml": "svg",
};

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    if (!MIME_TO_EXT[file.mimetype]) {
      cb(
        new AppError(
          400,
          "INVALID_FILE_TYPE",
          "Only JPEG, PNG, WebP, and SVG images are allowed"
        )
      );
      return;
    }
    cb(null, true);
  },
});

function handleSingleFileUpload(req: Request, res: Response, next: NextFunction): void {
  upload.single("file")(req, res, (err: unknown) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        next(new AppError(400, "FILE_TOO_LARGE", "Image file size must not exceed 5 MB"));
        return;
      }
      next(new AppError(400, "UPLOAD_ERROR", err.message));
      return;
    }
    if (err) {
      next(err);
      return;
    }
    next();
  });
}

const uploadMediaBodySchema = z.object({
  folder: z
    .enum(["universities", "programs", "services", "articles", "general"])
    .default("general"),
  altTextEn: z.string().trim().max(250).optional(),
  altTextAr: z.string().trim().max(250).optional(),
});

const listMediaQuerySchema = z.object({
  q: z.string().trim().min(1).max(120).optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

const mediaIdParamSchema = z.object({
  id: z.string().uuid("Invalid media asset ID"),
});

type UploadMediaBody = z.infer<typeof uploadMediaBodySchema>;
type ListMediaQuery = z.infer<typeof listMediaQuerySchema>;
type MediaIdParam = z.infer<typeof mediaIdParamSchema>;

adminMediaRouter.post(
  "/",
  handleSingleFileUpload,
  validate({ body: uploadMediaBodySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const admin = getAuthenticatedAdmin(res);

      if (!req.file) {
        throw new AppError(400, "FILE_REQUIRED", "An image file is required in the 'file' field");
      }

      const { body } = res.locals.validated as ValidatedData<UploadMediaBody>;
      const ext = MIME_TO_EXT[req.file.mimetype];
      const storagePath = `${body.folder}/${Date.now()}-${crypto.randomUUID()}.${ext}`;
      const bucket = env.SUPABASE_STORAGE_BUCKET;

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(storagePath, req.file.buffer, {
          contentType: req.file.mimetype,
          upsert: false,
        });

      if (uploadError) {
        throw new AppError(502, "STORAGE_UPLOAD_FAILED", `Supabase Storage error: ${uploadError.message}`);
      }

      const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(storagePath);

      let asset;
      try {
        asset = await prisma.mediaAsset.create({
          data: {
            storageBucket: bucket,
            storagePath,
            publicUrl: publicUrlData.publicUrl,
            mimeType: req.file.mimetype,
            sizeBytes: req.file.size,
            altTextEn: body.altTextEn || null,
            altTextAr: body.altTextAr || null,
          },
        });
      } catch (dbErr) {
        await supabase.storage.from(bucket).remove([storagePath]);
        throw dbErr;
      }

      await recordAuditLog({
        adminId: admin.id,
        action: "CREATE",
        entityType: "media_asset",
        entityId: asset.id,
        details: {
          storagePath: asset.storagePath,
          mimeType: asset.mimeType,
          sizeBytes: asset.sizeBytes,
        },
      });

      res.status(201).json({ success: true, data: asset });
    } catch (err) {
      next(err);
    }
  }
);

adminMediaRouter.get(
  "/",
  validate({ query: listMediaQuerySchema }),
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const { query } = res.locals.validated as ValidatedData<unknown, ListMediaQuery>;
      const skip = (query.page - 1) * query.limit;
      const where: Prisma.MediaAssetWhereInput = {};

      if (query.q) {
        where.OR = [
          { storagePath: { contains: query.q, mode: "insensitive" } },
          { altTextEn: { contains: query.q, mode: "insensitive" } },
          { altTextAr: { contains: query.q, mode: "insensitive" } },
        ];
      }

      const [items, total] = await Promise.all([
        prisma.mediaAsset.findMany({
          where,
          skip,
          take: query.limit,
          orderBy: { createdAt: "desc" },
        }),
        prisma.mediaAsset.count({ where }),
      ]);

      res.status(200).json({
        success: true,
        data: items,
        meta: {
          page: query.page,
          limit: query.limit,
          total,
          totalPages: Math.ceil(total / query.limit),
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

adminMediaRouter.delete(
  "/:id",
  validate({ params: mediaIdParamSchema }),
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const admin = getAuthenticatedAdmin(res);
      const { params } = res.locals.validated as ValidatedData<unknown, unknown, MediaIdParam>;

      const asset = await prisma.mediaAsset.findUnique({
        where: { id: params.id },
      });

      if (!asset) {
        throw new AppError(404, "MEDIA_NOT_FOUND", "Media asset not found");
      }

      const { error: removeError } = await supabase.storage
        .from(asset.storageBucket)
        .remove([asset.storagePath]);

      if (removeError) {
        throw new AppError(502, "STORAGE_DELETE_FAILED", `Supabase Storage error: ${removeError.message}`);
      }

      await prisma.mediaAsset.delete({
        where: { id: asset.id },
      });

      await recordAuditLog({
        adminId: admin.id,
        action: "DELETE",
        entityType: "media_asset",
        entityId: asset.id,
        details: { storagePath: asset.storagePath },
      });

      res.status(200).json({
        success: true,
        data: { id: asset.id, storagePath: asset.storagePath },
      });
    } catch (err) {
      next(err);
    }
  }
);