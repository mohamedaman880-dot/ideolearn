import fs from "node:fs";
import path from "node:path";
import { env } from "../config/env";
import { prisma } from "../lib/prisma";
import { supabase } from "../lib/supabase";

interface MediaItem {
  localFile: string;
  storageKey: string;
  mimeType: "image/jpeg" | "image/png" | "image/webp" | "image/svg+xml";
  altTextEn: string;
  altTextAr: string;
}

interface UniversityMediaBundle {
  slug: string;
  logo: MediaItem;
  gallery: MediaItem[];
}

const STAGING_DIR =
  "C:/Users/User/.gemini/antigravity/brain/aafabcee-0bef-4c2a-b8d1-751aff356a7a/scratch/uni_media";

const MEDIA_BUNDLES: UniversityMediaBundle[] = [
  {
    slug: "mount-kigali-university",
    logo: {
      localFile: "mount-kigali-university/logo-2022.png",
      storageKey: "universities/mount-kigali-university/logo.png",
      mimeType: "image/png",
      altTextEn: "Mount Kigali University official logo",
      altTextAr: "الشعار الرسمي لجامعة ماونت كيغالي",
    },
    gallery: [
      {
        localFile: "mount-kigali-university/extra-2.jpg",
        storageKey: "universities/mount-kigali-university/campus-aerial.jpg",
        mimeType: "image/jpeg",
        altTextEn: "Mount Kigali University main campus aerial view in Kigali",
        altTextAr: "لقطة جوية للحرم الرئيسي لجامعة ماونت كيغالي في كيغالي",
      },
      {
        localFile: "mount-kigali-university/building-3.jpg",
        storageKey: "universities/mount-kigali-university/library-lounge.jpg",
        mimeType: "image/jpeg",
        altTextEn: "Mount Kigali University student library and study lounge",
        altTextAr: "مكتبة وقاعة المذاكرة في جامعة ماونت كيغالي",
      },
      {
        localFile: "mount-kigali-university/building-2.png",
        storageKey: "universities/mount-kigali-university/student-hostel.png",
        mimeType: "image/png",
        altTextEn: "Mount Kigali University student hostel building",
        altTextAr: "مبنى سكن الطالبات في جامعة ماونت كيغالي",
      },
    ],
  },
  {
    slug: "unilak-university",
    logo: {
      localFile: "unilak-university/logo.png",
      storageKey: "universities/unilak-university/logo.png",
      mimeType: "image/png",
      altTextEn: "UNILAK University official logo",
      altTextAr: "الشعار الرسمي لجامعة يونيلاك",
    },
    gallery: [
      {
        localFile: "unilak-university/campus-kigali.jpg",
        storageKey: "universities/unilak-university/campus-kigali.jpg",
        mimeType: "image/jpeg",
        altTextEn: "UNILAK Kigali main campus building exterior",
        altTextAr: "واجهة الحرم الجامعي الرئيسي لجامعة يونيلاك في كيغالي",
      },
      {
        localFile: "unilak-university/campus-3.jpg",
        storageKey: "universities/unilak-university/graduation-ceremony.jpg",
        mimeType: "image/jpeg",
        altTextEn: "UNILAK University graduating students",
        altTextAr: "طلاب خريجو جامعة يونيلاك في حفل التخرج",
      },
      {
        localFile: "unilak-university/campus-2.jpg",
        storageKey: "universities/unilak-university/graduation-folder.jpg",
        mimeType: "image/jpeg",
        altTextEn: "UNILAK University official graduation certificate folder",
        altTextAr: "ملف شهادة التخرج الرسمي لجامعة يونيلاك",
      },
    ],
  },
  {
    slug: "kigali-independent-university-ulk",
    logo: {
      localFile: "kigali-independent-university-ulk/logo-full.png",
      storageKey: "universities/kigali-independent-university-ulk/logo.png",
      mimeType: "image/png",
      altTextEn: "Kigali Independent University (ULK) official crest",
      altTextAr: "الشعار الرسمي لجامعة كيغالي المستقلة (ULK)",
    },
    gallery: [
      {
        localFile: "kigali-independent-university-ulk/campus-economics.jpg",
        storageKey: "universities/kigali-independent-university-ulk/campus-economics.jpg",
        mimeType: "image/jpeg",
        altTextEn: "ULK Economics and Business Studies Building in Kigali",
        altTextAr: "مبنى كلية الاقتصاد ودراسات الأعمال في جامعة كيغالي المستقلة",
      },
      {
        localFile: "kigali-independent-university-ulk/campus-admin.jpg",
        storageKey: "universities/kigali-independent-university-ulk/campus-admin.jpg",
        mimeType: "image/jpeg",
        altTextEn: "ULK Masters and Administration Building",
        altTextAr: "مبنى الإدارة والدراسات العليا في جامعة كيغالي المستقلة",
      },
      {
        localFile: "kigali-independent-university-ulk/campus-library.jpg",
        storageKey: "universities/kigali-independent-university-ulk/digital-library.jpg",
        mimeType: "image/jpeg",
        altTextEn: "ULK Digital Library interior with students",
        altTextAr: "المكتبة الرقمية داخل جامعة كيغالي المستقلة",
      },
    ],
  },
  {
    slug: "university-of-kigali",
    logo: {
      localFile: "university-of-kigali/logo-hires.png",
      storageKey: "universities/university-of-kigali/logo.png",
      mimeType: "image/png",
      altTextEn: "University of Kigali official logo",
      altTextAr: "الشعار الرسمي لجامعة كيغالي",
    },
    gallery: [
      {
        localFile: "university-of-kigali/campus-main.jpg",
        storageKey: "universities/university-of-kigali/campus-main.jpg",
        mimeType: "image/jpeg",
        altTextEn: "University of Kigali main campus building exterior",
        altTextAr: "واجهة المبنى الرئيسي لجامعة كيغالي",
      },
      {
        localFile: "university-of-kigali/campus-remera.jpg",
        storageKey: "universities/university-of-kigali/campus-lecture-hall.jpg",
        mimeType: "image/jpeg",
        altTextEn: "University of Kigali lecture hall session",
        altTextAr: "قاعة محاضرات داخل جامعة كيغالي",
      },
      {
        localFile: "university-of-kigali/campus-life.jpg",
        storageKey: "universities/university-of-kigali/graduation-ceremony.jpg",
        mimeType: "image/jpeg",
        altTextEn: "University of Kigali graduation ceremony",
        altTextAr: "حفل التخرج في جامعة كيغالي",
      },
    ],
  },
  {
    slug: "ines-ruhengeri-institute",
    logo: {
      localFile: "ines-ruhengeri-institute/logo-full.png",
      storageKey: "universities/ines-ruhengeri-institute/logo.png",
      mimeType: "image/png",
      altTextEn: "INES-Ruhengeri official emblem",
      altTextAr: "الشعار الرسمي لمعهد إينيس روهينجيري",
    },
    gallery: [
      {
        localFile: "ines-ruhengeri-institute/campus-muhabura.jpg",
        storageKey: "universities/ines-ruhengeri-institute/campus-muhabura.jpg",
        mimeType: "image/jpeg",
        altTextEn: "INES-Ruhengeri campus with Mount Muhabura in Musanze",
        altTextAr: "حرم معهد إينيس روهينجيري في موسانزي مع جبل موهابورا",
      },
      {
        localFile: "ines-ruhengeri-institute/campus-library.jpg",
        storageKey: "universities/ines-ruhengeri-institute/campus-library.jpg",
        mimeType: "image/jpeg",
        altTextEn: "INES-Ruhengeri Main Library entrance",
        altTextAr: "مدخل المكتبة الرئيسية في معهد إينيس روهينجيري",
      },
    ],
  },
  {
    slug: "university-of-rwanda",
    logo: {
      localFile: "university-of-rwanda/logo-square.png",
      storageKey: "universities/university-of-rwanda/logo.png",
      mimeType: "image/png",
      altTextEn: "University of Rwanda official circular emblem",
      altTextAr: "الشعار الرسمي لجامعة رواندا الوطنية",
    },
    gallery: [
      {
        localFile: "university-of-rwanda/campus-nyarugenge.jpg",
        storageKey: "universities/university-of-rwanda/campus-nyarugenge.jpg",
        mimeType: "image/jpeg",
        altTextEn: "University of Rwanda Nyarugenge Campus (CST) in Kigali",
        altTextAr: "حرم نياروغنغي (كلية العلوم والتكنولوجيا) بجامعة رواندا في كيغالي",
      },
      {
        localFile: "university-of-rwanda/campus-huye.jpg",
        storageKey: "universities/university-of-rwanda/campus-huye.jpg",
        mimeType: "image/jpeg",
        altTextEn: "University of Rwanda Huye Campus (CASS) courtyard",
        altTextAr: "ساحة حرم هويي (كلية الآداب والعلوم الاجتماعية) بجامعة رواندا",
      },
      {
        localFile: "university-of-rwanda/campus-remera.jpg",
        storageKey: "universities/university-of-rwanda/campus-remera.jpg",
        mimeType: "image/jpeg",
        altTextEn: "University of Rwanda Remera Campus (CMHS) in Kigali",
        altTextAr: "حرم ريميرا (كلية الطب والعلوم الصحية) بجامعة رواندا في كيغالي",
      },
      {
        localFile: "university-of-rwanda/campus-hq.jpg",
        storageKey: "universities/university-of-rwanda/campus-hq.jpg",
        mimeType: "image/jpeg",
        altTextEn: "University of Rwanda headquarters building",
        altTextAr: "مبنى المقر الرئيسي لجامعة رواندا الوطنية",
      },
    ],
  },
  {
    slug: "utb-university",
    logo: {
      localFile: "utb-university/logo-studyrwanda.png",
      storageKey: "universities/utb-university/logo.png",
      mimeType: "image/png",
      altTextEn: "University of Tourism, Technology and Business Studies (UTB) logo",
      altTextAr: "الشعار الرسمي لجامعة السياحة والتكنولوجيا ودراسات الأعمال (UTB)",
    },
    gallery: [],
  },
];

async function uploadAndRecord(bucket: string, item: MediaItem): Promise<string> {
  const fullPath = path.join(STAGING_DIR, item.localFile);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing staged image file: ${fullPath}`);
  }
  const buffer = fs.readFileSync(fullPath);

  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(item.storageKey, buffer, {
      contentType: item.mimeType,
      upsert: true,
    });

  if (uploadError) {
    throw new Error(`Failed uploading ${item.storageKey}: ${uploadError.message}`);
  }

  const { data: pub } = supabase.storage.from(bucket).getPublicUrl(item.storageKey);
  const publicUrl = pub.publicUrl;

  await prisma.mediaAsset.upsert({
    where: { storagePath: item.storageKey },
    update: {
      storageBucket: bucket,
      publicUrl,
      mimeType: item.mimeType,
      sizeBytes: buffer.length,
      altTextEn: item.altTextEn,
      altTextAr: item.altTextAr,
    },
    create: {
      storageBucket: bucket,
      storagePath: item.storageKey,
      publicUrl,
      mimeType: item.mimeType,
      sizeBytes: buffer.length,
      altTextEn: item.altTextEn,
      altTextAr: item.altTextAr,
    },
  });

  return publicUrl;
}

async function main() {
  const bucket = env.SUPABASE_STORAGE_BUCKET;
  console.log(`Uploading university media into Supabase bucket "${bucket}"...`);

  let uploadedCount = 0;
  for (const bundle of MEDIA_BUNDLES) {
    const logoUrl = await uploadAndRecord(bucket, bundle.logo);
    uploadedCount += 1;

    const galleryUrls: string[] = [];
    for (const img of bundle.gallery) {
      const url = await uploadAndRecord(bucket, img);
      galleryUrls.push(url);
      uploadedCount += 1;
    }

    await prisma.university.update({
      where: { slug: bundle.slug },
      data: {
        logoUrl,
        galleryUrls,
      },
    });

    console.log(
      `Linked ${bundle.slug}: logo + ${galleryUrls.length} gallery image(s).`
    );
  }

  const mediaTotal = await prisma.mediaAsset.count();
  console.log(
    `Done! Uploaded/synced ${uploadedCount} assets. Total media_assets rows: ${mediaTotal}.`
  );
}

main()
  .catch((err) => {
    console.error("Media upload failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
