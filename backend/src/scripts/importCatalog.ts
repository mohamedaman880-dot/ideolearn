import fs from "node:fs";
import path from "node:path";
import { PrismaClient, PublishStatus } from "@prisma/client";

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
}

interface CatalogUniversity {
  slug: string;
  nameEn: string;
  nameAr: string;
  city: string;
  country: string;
  shortDescEn: string;
  shortDescAr: string;
  fullDescEn: string;
  fullDescAr: string;
  facultiesEn: string[];
  facultiesAr: string[];
  programs: CatalogProgram[];
}

interface CatalogFile {
  source: string;
  universities: CatalogUniversity[];
}

const prisma = new PrismaClient();
const isDryRun = process.argv.includes("--dry-run");
const publishImmediately = process.argv.includes("--publish");
const status = publishImmediately ? PublishStatus.PUBLISHED : PublishStatus.DRAFT;

async function main() {
  const dataPath = path.resolve(__dirname, "../../prisma/data/ideolearn-pdf-catalog.json");
  const raw = fs.readFileSync(dataPath, "utf8");
  const catalog = JSON.parse(raw) as CatalogFile;

  let totalPrograms = 0;
  const uniSlugs = new Set<string>();
  const progSlugs = new Set<string>();

  for (const uni of catalog.universities) {
    if (uniSlugs.has(uni.slug)) {
      throw new Error(`Duplicate university slug in JSON: ${uni.slug}`);
    }
    uniSlugs.add(uni.slug);
    for (const prog of uni.programs) {
      if (progSlugs.has(prog.slug)) {
        throw new Error(`Duplicate program slug in JSON: ${prog.slug}`);
      }
      progSlugs.add(prog.slug);
      totalPrograms += 1;
    }
  }

  console.log(`Source: ${catalog.source}`);
  console.log(`Validated ${catalog.universities.length} universities and ${totalPrograms} programs (status: ${status}).`);

  if (isDryRun) {
    for (const uni of catalog.universities) {
      console.log(`  - ${uni.nameEn} (${uni.slug}): ${uni.programs.length} programs`);
    }
    console.log("Dry run complete. No database changes made.");
    return;
  }

  for (const uni of catalog.universities) {
    const savedUni = await prisma.university.upsert({
      where: { slug: uni.slug },
      update: {
        nameEn: uni.nameEn,
        nameAr: uni.nameAr,
        facultiesEn: uni.facultiesEn,
        facultiesAr: uni.facultiesAr,
      },
      create: {
        slug: uni.slug,
        nameEn: uni.nameEn,
        nameAr: uni.nameAr,
        city: uni.city,
        country: uni.country,
        shortDescEn: uni.shortDescEn,
        shortDescAr: uni.shortDescAr,
        fullDescEn: uni.fullDescEn,
        fullDescAr: uni.fullDescAr,
        facultiesEn: uni.facultiesEn,
        facultiesAr: uni.facultiesAr,
        status,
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
          durationYears: prog.durationYears,
          annualTuitionUsd: prog.annualTuitionUsd,
          totalTuitionUsd: prog.totalTuitionUsd,
          confirmationNoteEn: prog.confirmationNoteEn ?? null,
          confirmationNoteAr: prog.confirmationNoteAr ?? null,
        },
        create: {
          universityId: savedUni.id,
          slug: prog.slug,
          nameEn: prog.nameEn,
          nameAr: prog.nameAr,
          descriptionEn: "",
          descriptionAr: "",
          facultyEn: prog.facultyEn,
          facultyAr: prog.facultyAr,
          durationYears: prog.durationYears,
          annualTuitionUsd: prog.annualTuitionUsd,
          totalTuitionUsd: prog.totalTuitionUsd,
          admissionReqEn: "",
          admissionReqAr: "",
          requiredDocsEn: "",
          requiredDocsAr: "",
          confirmationNoteEn: prog.confirmationNoteEn ?? null,
          confirmationNoteAr: prog.confirmationNoteAr ?? null,
          status,
        },
      });
    }

    console.log(`Imported ${uni.nameEn}: ${uni.programs.length} programs.`);
  }

  const [uniCount, progCount] = await Promise.all([
    prisma.university.count(),
    prisma.program.count(),
  ]);
  console.log(`Done! Database now holds ${uniCount} universities and ${progCount} programs.`);
}

main()
  .catch((err) => {
    console.error("Catalog import failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
