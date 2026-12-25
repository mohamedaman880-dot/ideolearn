import fs from "node:fs";
import path from "node:path";
import { PrismaClient, PublishStatus } from "@prisma/client";
import { z } from "zod";
import {
  UNIVERSITY_ENRICHMENT,
  REQ_DOCS_BY_UNI,
  THREE_INTAKES_NOTE,
  UR_SINGLE_INTAKE_NOTE,
  type ReferenceLink,
} from "./catalogEnrichment/universities";
import { PROGRAMS_ENRICHMENT_A } from "./catalogEnrichment/programsA";
import { PROGRAMS_ENRICHMENT_B } from "./catalogEnrichment/programsB";

interface CatalogProgram {
  slug: string;
  nameEn: string;
  nameAr: string;
  facultyEn: string;
  facultyAr: string;
  durationYears: number;
  annualTuitionUsd: number | null;
  totalTuitionUsd: number | null;
  confirmationNoteEn?: string | null;
  confirmationNoteAr?: string | null;
  descriptionEn?: string;
  descriptionAr?: string;
  admissionReqEn?: string;
  admissionReqAr?: string;
  requiredDocsEn?: string;
  requiredDocsAr?: string;
}

interface CatalogUniversity {
  slug: string;
  nameEn: string;
  nameAr: string;
  city: string;
  country: string;
  officialWebsiteUrl?: string | null;
  shortDescEn: string;
  shortDescAr: string;
  fullDescEn: string;
  fullDescAr: string;
  facultiesEn: string[];
  facultiesAr: string[];
  generalAdmissionEn?: string | null;
  generalAdmissionAr?: string | null;
  referenceLinks?: ReferenceLink[];
  programs: CatalogProgram[];
}

interface CatalogFile {
  source: string;
  universities: CatalogUniversity[];
}

const referenceLinkSchema = z.object({
  labelEn: z.string().trim().min(1).max(160),
  labelAr: z.string().trim().max(160).optional(),
  url: z.string().trim().url().max(500),
});

const universityValidationSchema = z.object({
  slug: z.string().trim().min(2).max(180),
  nameEn: z.string().trim().min(2).max(200),
  nameAr: z.string().trim().min(2).max(200),
  shortDescEn: z.string().trim().min(5),
  shortDescAr: z.string().trim().min(5),
  fullDescEn: z.string().trim().min(10),
  fullDescAr: z.string().trim().min(10),
  city: z.string().trim().min(2).max(120),
  country: z.string().trim().min(2).max(120),
  officialWebsiteUrl: z.string().trim().url().max(500),
  facultiesEn: z.array(z.string().trim().min(1).max(160)).min(1),
  facultiesAr: z.array(z.string().trim().min(1).max(160)).min(1),
  generalAdmissionEn: z.string().trim().min(10),
  generalAdmissionAr: z.string().trim().min(10),
  referenceLinks: z.array(referenceLinkSchema),
});

const programValidationSchema = z.object({
  slug: z.string().trim().min(2).max(200),
  nameEn: z.string().trim().min(2).max(220),
  nameAr: z.string().trim().min(2).max(220),
  descriptionEn: z.string().trim().min(10),
  descriptionAr: z.string().trim().min(10),
  facultyEn: z.string().trim().min(2).max(160),
  facultyAr: z.string().trim().min(2).max(160),
  durationYears: z.number().positive().max(20),
  annualTuitionUsd: z.number().nonnegative().nullable(),
  totalTuitionUsd: z.number().nonnegative().nullable(),
  admissionReqEn: z.string().trim().min(5),
  admissionReqAr: z.string().trim().min(5),
  requiredDocsEn: z.string().trim().min(5),
  requiredDocsAr: z.string().trim().min(5),
});

const isDryRun = process.argv.includes("--dry-run");
const prisma = new PrismaClient();

async function main() {
  const dataPath = path.resolve(
    __dirname,
    "../../prisma/data/ideolearn-pdf-catalog.json"
  );
  const catalog = JSON.parse(fs.readFileSync(dataPath, "utf8")) as CatalogFile;

  const allProgramsMeta = {
    ...PROGRAMS_ENRICHMENT_A,
    ...PROGRAMS_ENRICHMENT_B,
  };

  // Check exact slug coverage (no missing, no extra unknown slugs)
  const jsonProgSlugs = new Set<string>();
  for (const uni of catalog.universities) {
    if (!UNIVERSITY_ENRICHMENT[uni.slug]) {
      throw new Error(`Missing university enrichment for: ${uni.slug}`);
    }
    if (!REQ_DOCS_BY_UNI[uni.slug]) {
      throw new Error(`Missing required docs template for: ${uni.slug}`);
    }
    for (const prog of uni.programs) {
      if (!allProgramsMeta[prog.slug]) {
        throw new Error(`Missing program enrichment for: ${prog.slug}`);
      }
      jsonProgSlugs.add(prog.slug);
    }
  }
  for (const slug of Object.keys(allProgramsMeta)) {
    if (!jsonProgSlugs.has(slug)) {
      throw new Error(`Unknown program slug in enrichment map: ${slug}`);
    }
  }

  // Merge + validate against backend admin Zod rules
  const enrichedCatalog: CatalogFile = {
    source: catalog.source,
    universities: catalog.universities.map((uni) => {
      const uniMeta = UNIVERSITY_ENRICHMENT[uni.slug];
      const docs = REQ_DOCS_BY_UNI[uni.slug];

      const enrichedUni: CatalogUniversity = {
        ...uni,
        city: uniMeta.city,
        country: uniMeta.country,
        officialWebsiteUrl: uniMeta.officialWebsiteUrl,
        shortDescEn: uniMeta.shortDescEn,
        shortDescAr: uniMeta.shortDescAr,
        fullDescEn: uniMeta.fullDescEn,
        fullDescAr: uniMeta.fullDescAr,
        facultiesEn: uniMeta.facultiesEn,
        facultiesAr: uniMeta.facultiesAr,
        generalAdmissionEn: uniMeta.generalAdmissionEn,
        generalAdmissionAr: uniMeta.generalAdmissionAr,
        referenceLinks: uniMeta.referenceLinks,
        programs: uni.programs.map((prog) => {
          const pMeta = allProgramsMeta[prog.slug];
          const isUr = uni.slug === "university-of-rwanda";
          const appendIntake = (
            existing: string | null | undefined,
            note: string
          ): string | null => {
            const base = (existing ?? "")
              .replace(THREE_INTAKES_NOTE.en, "")
              .replace(THREE_INTAKES_NOTE.ar, "")
              .replace(UR_SINGLE_INTAKE_NOTE.en, "")
              .replace(UR_SINGLE_INTAKE_NOTE.ar, "")
              .trim();
            return base ? `${base}\n\n${note}` : note;
          };

          const enrichedProg: CatalogProgram = {
            ...prog,
            facultyEn: pMeta.facultyEn,
            facultyAr: pMeta.facultyAr,
            descriptionEn: pMeta.descriptionEn,
            descriptionAr: pMeta.descriptionAr,
            admissionReqEn: pMeta.admissionReqEn,
            admissionReqAr: pMeta.admissionReqAr,
            requiredDocsEn: docs.en,
            requiredDocsAr: docs.ar,
            confirmationNoteEn: appendIntake(
              prog.confirmationNoteEn,
              isUr ? UR_SINGLE_INTAKE_NOTE.en : THREE_INTAKES_NOTE.en
            ),
            confirmationNoteAr: appendIntake(
              prog.confirmationNoteAr,
              isUr ? UR_SINGLE_INTAKE_NOTE.ar : THREE_INTAKES_NOTE.ar
            ),
          };
          programValidationSchema.parse(enrichedProg);
          return enrichedProg;
        }),
      };

      universityValidationSchema.parse(enrichedUni);
      return enrichedUni;
    }),
  };

  const totalPrograms = enrichedCatalog.universities.reduce(
    (sum, u) => sum + u.programs.length,
    0
  );
  console.log(
    `Validated enrichment for ${enrichedCatalog.universities.length} universities and ${totalPrograms} programs against admin Zod rules.`
  );

  if (isDryRun) {
    console.log("Dry run complete. No files or database records modified.");
    return;
  }

  // Persist enriched JSON as single source of truth
  fs.writeFileSync(dataPath, JSON.stringify(enrichedCatalog, null, 2) + "\n", "utf8");
  console.log(`Updated ${dataPath}`);

  // Update all universities and programs in PostgreSQL and publish them
  for (const uni of enrichedCatalog.universities) {
    const savedUni = await prisma.university.upsert({
      where: { slug: uni.slug },
      update: {
        nameEn: uni.nameEn,
        nameAr: uni.nameAr,
        city: uni.city,
        country: uni.country,
        officialWebsiteUrl: uni.officialWebsiteUrl ?? null,
        shortDescEn: uni.shortDescEn,
        shortDescAr: uni.shortDescAr,
        fullDescEn: uni.fullDescEn,
        fullDescAr: uni.fullDescAr,
        facultiesEn: uni.facultiesEn,
        facultiesAr: uni.facultiesAr,
        generalAdmissionEn: uni.generalAdmissionEn ?? null,
        generalAdmissionAr: uni.generalAdmissionAr ?? null,
        referenceLinks: (uni.referenceLinks ?? []) as unknown as object[],
        status: PublishStatus.PUBLISHED,
      },
      create: {
        slug: uni.slug,
        nameEn: uni.nameEn,
        nameAr: uni.nameAr,
        city: uni.city,
        country: uni.country,
        officialWebsiteUrl: uni.officialWebsiteUrl ?? null,
        shortDescEn: uni.shortDescEn,
        shortDescAr: uni.shortDescAr,
        fullDescEn: uni.fullDescEn,
        fullDescAr: uni.fullDescAr,
        facultiesEn: uni.facultiesEn,
        facultiesAr: uni.facultiesAr,
        generalAdmissionEn: uni.generalAdmissionEn ?? null,
        generalAdmissionAr: uni.generalAdmissionAr ?? null,
        referenceLinks: (uni.referenceLinks ?? []) as unknown as object[],
        status: PublishStatus.PUBLISHED,
      },
    });

    for (const prog of uni.programs) {
      await prisma.program.upsert({
        where: { slug: prog.slug },
        update: {
          universityId: savedUni.id,
          nameEn: prog.nameEn,
          nameAr: prog.nameAr,
          facultyEn: prog.facultyEn,
          facultyAr: prog.facultyAr,
          descriptionEn: prog.descriptionEn ?? "",
          descriptionAr: prog.descriptionAr ?? "",
          durationYears: prog.durationYears,
          annualTuitionUsd: prog.annualTuitionUsd,
          totalTuitionUsd: prog.totalTuitionUsd,
          admissionReqEn: prog.admissionReqEn ?? "",
          admissionReqAr: prog.admissionReqAr ?? "",
          requiredDocsEn: prog.requiredDocsEn ?? "",
          requiredDocsAr: prog.requiredDocsAr ?? "",
          confirmationNoteEn: prog.confirmationNoteEn ?? null,
          confirmationNoteAr: prog.confirmationNoteAr ?? null,
          status: PublishStatus.PUBLISHED,
        },
        create: {
          universityId: savedUni.id,
          slug: prog.slug,
          nameEn: prog.nameEn,
          nameAr: prog.nameAr,
          facultyEn: prog.facultyEn,
          facultyAr: prog.facultyAr,
          descriptionEn: prog.descriptionEn ?? "",
          descriptionAr: prog.descriptionAr ?? "",
          durationYears: prog.durationYears,
          annualTuitionUsd: prog.annualTuitionUsd,
          totalTuitionUsd: prog.totalTuitionUsd,
          admissionReqEn: prog.admissionReqEn ?? "",
          admissionReqAr: prog.admissionReqAr ?? "",
          requiredDocsEn: prog.requiredDocsEn ?? "",
          requiredDocsAr: prog.requiredDocsAr ?? "",
          confirmationNoteEn: prog.confirmationNoteEn ?? null,
          confirmationNoteAr: prog.confirmationNoteAr ?? null,
          status: PublishStatus.PUBLISHED,
        },
      });
    }

    console.log(
      `Enriched & published ${uni.nameEn}: ${uni.programs.length} programs.`
    );
  }

  // Verify final status distribution
  const [uniStatuses, progStatuses] = await Promise.all([
    prisma.university.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.program.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);

  console.log("Final University status counts:", JSON.stringify(uniStatuses));
  console.log("Final Program status counts:", JSON.stringify(progStatuses));
}

main()
  .catch((err) => {
    console.error("Enrichment & publish failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
