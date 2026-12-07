const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const ARCHIVE_DIR = path.join(__dirname, '..', process.env.UPLOAD_DIR || 'uploads', 'reports', 'arsip-terdahulu');
const DESKRIPSI_PATH = path.join(ARCHIVE_DIR, 'deskripsi.txt');

/**
 * Parse blok teks deskripsi.txt menjadi array objek arsip penelitian
 */
function parseDeskripsi(rawText) {
  const lines = rawText.split(/\r?\n/);
  const entries = [];
  let current = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    // Deteksi awal blok baru: "1. Tahun kajian\t2025" atau "1. Tahun kajian  2025"
    const startMatch = line.match(/^(\d+)\.\s*Tahun kajian[\t ]+(.+)$/i);
    if (startMatch) {
      if (current) entries.push(current);
      current = {
        num: parseInt(startMatch[1], 10),
        year: parseInt(startMatch[2].trim(), 10) || new Date().getFullYear(),
        title: '',
        focusArea: 'Penelitian & Pengembangan Daerah',
        opd: '',
        institutionName: ''
      };
      continue;
    }

    if (!current) continue;

    const splitTab = (prefixRegex) => {
      const m = line.match(prefixRegex);
      return m ? m[1].trim() : null;
    };

    const namaKajian = splitTab(/^Nama kajian[\t ]+(.+)$/i);
    if (namaKajian !== null) {
      current.title = namaKajian;
      continue;
    }

    const urusan = splitTab(/^Urusan[\t ]+(.+)$/i);
    if (urusan !== null) {
      current.focusArea = urusan;
      continue;
    }

    const opd = splitTab(/^OPD[\t ]+(.+)$/i);
    if (opd !== null) {
      current.opd = opd;
      continue;
    }

    const lembaga = splitTab(/^Lembaga kajian[\t ]+(.+)$/i);
    if (lembaga !== null) {
      current.institutionName = lembaga;
      continue;
    }
  }

  if (current) entries.push(current);
  return entries;
}

async function main() {
  console.log('===============================================================');
  console.log('--- SEEDING ARSIP PENELITIAN TERDAHULU (BRIDA) ---');
  console.log('===============================================================');

  if (!fs.existsSync(DESKRIPSI_PATH)) {
    throw new Error(`File deskripsi.txt tidak ditemukan di: ${DESKRIPSI_PATH}`);
  }

  // Cari akun Kepala BRIDA sebagai pengunggah default arsip
  let uploader = await prisma.user.findFirst({
    where: { role: 'KEPALA_BRIDA' }
  });
  if (!uploader) {
    uploader = await prisma.user.findFirst();
  }
  if (!uploader) {
    throw new Error('Belum ada akun user di database. Jalankan `npm run seed` terlebih dahulu.');
  }

  const rawText = fs.readFileSync(DESKRIPSI_PATH, 'utf8');
  const entries = parseDeskripsi(rawText);

  console.log(`Ditemukan ${entries.length} entri arsip di deskripsi.txt.`);

  let insertedOrUpdated = 0;
  let withPerdaCount = 0;
  let missingReportCount = 0;

  for (const item of entries) {
    const archiveCode = `ARSIP-${item.year}-${String(item.num).padStart(4, '0')}`;
    const reportFilename = `${item.num}.pdf`;
    const perdaFilename = `${item.num} a.pdf`;

    const hasReport = fs.existsSync(path.join(ARCHIVE_DIR, reportFilename));
    const hasPerda = fs.existsSync(path.join(ARCHIVE_DIR, perdaFilename));

    if (!hasReport) {
      missingReportCount++;
      console.warn(`  ! Peringatan: File laporan ${reportFilename} tidak ditemukan untuk entri #${item.num}`);
    }
    if (hasPerda) {
      withPerdaCount++;
    }

    const finalReportUrl = hasReport ? `/uploads/reports/arsip-terdahulu/${reportFilename}` : null;
    const academicPaperUrl = hasPerda ? `/uploads/reports/arsip-terdahulu/${perdaFilename}` : null;
    const abstractText = item.opd ? `OPD Terkait: ${item.opd}` : null;
    const lembaga = item.institutionName || 'Tim Peneliti / Lembaga Kajian Daerah';

    await prisma.researchArchive.upsert({
      where: { archiveCode },
      update: {
        title: item.title,
        researcherName: lembaga,
        institutionName: lembaga,
        focusArea: item.focusArea,
        year: item.year,
        abstractText,
        finalReportUrl,
        academicPaperUrl,
        uploadedById: uploader.id
      },
      create: {
        archiveCode,
        title: item.title,
        researcherName: lembaga,
        institutionName: lembaga,
        focusArea: item.focusArea,
        year: item.year,
        abstractText,
        finalReportUrl,
        academicPaperUrl,
        policyBriefUrl: null,
        uploadedById: uploader.id
      }
    });

    insertedOrUpdated++;
  }

  console.log('===============================================================');
  console.log(`✓ Selesai! ${insertedOrUpdated} arsip berhasil di-upsert ke research_archives.`);
  console.log(`  - Memiliki Laporan PDF        : ${insertedOrUpdated - missingReportCount}`);
  console.log(`  - Memiliki Perda/Perbup (a.pdf): ${withPerdaCount}`);
  console.log(`  - Pengunggah (Kepala BRIDA)   : ${uploader.name}`);
  console.log('===============================================================');
}

main()
  .catch((e) => {
    console.error('Error saat seeding arsip:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
