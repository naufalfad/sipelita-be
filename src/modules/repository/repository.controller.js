const prisma = require('../../prisma');

/**
 * Helper generate nomor arsip unik (ARSIP-YYYY-XXXX)
 */
const generateArchiveCode = async (year) => {
  const targetYear = parseInt(year, 10) || new Date().getFullYear();
  const prefix = `ARSIP-${targetYear}-`;
  const count = await prisma.researchArchive.count({
    where: {
      archiveCode: { startsWith: prefix }
    }
  });
  const seq = String(count + 1).padStart(4, '0');
  const candidate = `${prefix}${seq}`;

  const exists = await prisma.researchArchive.findUnique({
    where: { archiveCode: candidate }
  });
  if (exists) {
    return `${prefix}${Date.now().toString().slice(-4)}`;
  }
  return candidate;
};

// =========================================================================
// 1. DAFTAR REPOSITORI TERPADU (HASIL RISET SI PELITA + ARSIP TERDAHULU)
// =========================================================================
const listRepository = async (req, res) => {
  try {
    const [approvedProposals, legacyArchives] = await Promise.all([
      prisma.researchProposal.findMany({
        where: {
          status: {
            in: ['RESULTS_APPROVED', 'FORWARDED_TO_OPD', 'COMPLETED']
          }
        },
        include: {
          researcher: {
            select: { id: true, name: true, institutionName: true, department: true }
          },
          agenda: {
            select: { id: true, title: true, field: true, year: true }
          },
          researchResult: true
        },
        orderBy: { updatedAt: 'desc' }
      }),
      prisma.researchArchive.findMany({
        include: {
          uploadedBy: {
            select: { id: true, name: true, position: true }
          }
        },
        orderBy: [{ year: 'desc' }, { createdAt: 'desc' }]
      })
    ]);

    const sipelitaItems = approvedProposals.map((p) => ({
      id: p.id,
      sourceType: 'SIPELITA',
      code: p.proposalNumber,
      title: p.researchResult?.finalTitle || p.title,
      researcherName: p.researcher?.name || 'Peneliti',
      institutionName: p.researcher?.institutionName || '-',
      focusArea: p.agenda?.field || p.focusArea || '-',
      year: p.agenda?.year || (p.submittedAt ? new Date(p.submittedAt).getFullYear() : new Date(p.createdAt).getFullYear()),
      abstractText: p.researchResult?.abstractSummary || p.background || '',
      finalReportUrl: p.researchResult?.finalReportFileUrl || null,
      academicPaperUrl: p.researchResult?.academicPaperFileUrl || null,
      policyBriefUrl: p.researchResult?.policyBriefFileUrl || p.researchResult?.policyBriefUrl || null,
      status: p.status,
      proposalId: p.id,
      createdAt: p.researchResult?.submittedAt || p.updatedAt
    }));

    const legacyItems = legacyArchives.map((a) => ({
      id: a.id,
      sourceType: 'LEGACY_ARCHIVE',
      code: a.archiveCode,
      title: a.title,
      researcherName: a.researcherName,
      institutionName: a.institutionName || '-',
      focusArea: a.focusArea,
      year: a.year,
      abstractText: a.abstractText || '',
      finalReportUrl: a.finalReportUrl,
      academicPaperUrl: a.academicPaperUrl,
      policyBriefUrl: a.policyBriefUrl,
      status: 'ARCHIVED',
      proposalId: null,
      ...(req.user ? { uploadedBy: a.uploadedBy } : {}),
      createdAt: a.createdAt
    }));

    const items = [...sipelitaItems, ...legacyItems].sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return res.json({
      success: true,
      data: {
        summary: {
          totalCount: items.length,
          sipelitaCount: sipelitaItems.length,
          legacyCount: legacyItems.length
        },
        items
      }
    });
  } catch (err) {
    console.error('listRepository error:', err);
    return res.status(500).json({
      success: false,
      message: 'Gagal memuat data repositori hasil penelitian.'
    });
  }
};

// =========================================================================
// 2. TAMBAH ARSIP PENELITIAN TERDAHULU (KHUSUS KEPALA BRIDA)
// =========================================================================
const createArchive = async (req, res) => {
  try {
    const {
      title,
      researcherName,
      institutionName,
      focusArea,
      year,
      abstractText
    } = req.body;

    if (!title || title.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Judul penelitian arsip wajib diisi minimal 10 karakter.'
      });
    }

    if (!researcherName || !researcherName.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Nama peneliti/penulis utama wajib diisi.'
      });
    }

    if (!focusArea || !focusArea.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Bidang kajian / fokus penelitian wajib diisi.'
      });
    }

    const parsedYear = parseInt(year, 10);
    if (!parsedYear || isNaN(parsedYear) || parsedYear < 1990 || parsedYear > 2099) {
      return res.status(400).json({
        success: false,
        message: 'Tahun pelaksanaan penelitian harus berupa 4 digit tahun yang valid.'
      });
    }

    const finalReportUrl = req.files?.finalReportFile?.[0]
      ? `/uploads/reports/${req.files.finalReportFile[0].filename}`
      : null;
    const academicPaperUrl = req.files?.academicPaperFile?.[0]
      ? `/uploads/reports/${req.files.academicPaperFile[0].filename}`
      : null;
    const policyBriefUrl = req.files?.policyBriefFile?.[0]
      ? `/uploads/reports/${req.files.policyBriefFile[0].filename}`
      : null;

    if (!finalReportUrl && !academicPaperUrl && !policyBriefUrl) {
      return res.status(400).json({
        success: false,
        message: 'Minimal unggah satu dokumen hasil penelitian (Laporan Akhir, Naskah Akademik, atau Policy Brief).'
      });
    }

    const archiveCode = await generateArchiveCode(parsedYear);

    const created = await prisma.researchArchive.create({
      data: {
        archiveCode,
        title: title.trim(),
        researcherName: researcherName.trim(),
        institutionName: institutionName ? institutionName.trim() : null,
        focusArea: focusArea.trim(),
        year: parsedYear,
        abstractText: abstractText ? abstractText.trim() : null,
        finalReportUrl,
        academicPaperUrl,
        policyBriefUrl,
        uploadedById: req.user.id
      },
      include: {
        uploadedBy: {
          select: { id: true, name: true, position: true }
        }
      }
    });

    return res.status(201).json({
      success: true,
      message: `Arsip penelitian terdahulu (${archiveCode}) berhasil ditambahkan ke repositori SI PELITA.`,
      data: created
    });
  } catch (err) {
    console.error('createArchive error:', err);
    return res.status(500).json({
      success: false,
      message: 'Gagal menyimpan arsip penelitian terdahulu.'
    });
  }
};

// =========================================================================
// 3. HAPUS ARSIP PENELITIAN TERDAHULU (KHUSUS KEPALA BRIDA)
// =========================================================================
const deleteArchive = async (req, res) => {
  try {
    const { id } = req.params;

    const existing = await prisma.researchArchive.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Data arsip penelitian tidak ditemukan.'
      });
    }

    await prisma.researchArchive.delete({ where: { id } });

    return res.json({
      success: true,
      message: `Arsip "${existing.title}" (${existing.archiveCode}) berhasil dihapus dari repositori.`
    });
  } catch (err) {
    console.error('deleteArchive error:', err);
    return res.status(500).json({
      success: false,
      message: 'Gagal menghapus arsip penelitian.'
    });
  }
};

module.exports = {
  listRepository,
  createArchive,
  deleteArchive
};
