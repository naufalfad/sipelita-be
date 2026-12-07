const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('===============================================================');
  console.log('--- RESET & SEEDING SI PELITA (DATASET LENGKAP MULTI-TAHAP) ---');
  console.log('===============================================================');

  const defaultPassword = await bcrypt.hash('password123', 10);

  // ---------------------------------------------------------------------------
  // 1. PEMBERSIHAN DATA TRANSAKSI (RESET ULANG TOTAL)
  // ---------------------------------------------------------------------------
  console.log('1. Membersihkan seluruh data pengajuan & transaksi lama...');
  await prisma.notification.deleteMany();
  await prisma.opdActionResponse.deleteMany();
  await prisma.opdDisposition.deleteMany();
  await prisma.policyRecommendation.deleteMany();
  await prisma.researchResult.deleteMany();
  await prisma.contractDocument.deleteMany();
  await prisma.kakDocument.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.researchArchive.deleteMany();
  await prisma.researchProposal.deleteMany();
  await prisma.researchAgenda.deleteMany();
  await prisma.opdResearchNeed.deleteMany();
  await prisma.fiscalBudgetCap.deleteMany();
  console.log('✓ Seluruh data transaksi, arsip & pagu fiskal lama berhasil di-reset.');

  // ---------------------------------------------------------------------------
  // 2. SEEDING / UPSERT AKUN PENGGUNA (USERS)
  // ---------------------------------------------------------------------------
  console.log('2. Menyiapkan akun pengguna sistem...');

  // 2.1 Akun Birokrasi BRIDA
  const stafBrida = await prisma.user.upsert({
    where: { email: 'staf.brida@pemda.go.id' },
    update: {},
    create: {
      name: 'Ahmad Fauzi, S.IP.',
      email: 'staf.brida@pemda.go.id',
      password: defaultPassword,
      role: 'STAF_BRIDA',
      institutionName: 'Badan Riset dan Inovasi Daerah (BRIDA)',
      position: 'Staf Verifikasi Administrasi & Dokumentasi Riset',
      nidnOrNip: '199204122018011002',
      phone: '08114811122'
    }
  });

  const reviewerBrida = await prisma.user.upsert({
    where: { email: 'reviewer@pemda.go.id' },
    update: {},
    create: {
      name: 'Dr. Siti Rahmawati, M.Si.',
      email: 'reviewer@pemda.go.id',
      password: defaultPassword,
      role: 'REVIEWER_BRIDA',
      institutionName: 'Badan Riset dan Inovasi Daerah (BRIDA)',
      position: 'Ketua Tim Teknis Litbang & Relevansi Kebijakan OPD',
      nidnOrNip: '198407152010012004',
      phone: '08114822233'
    }
  });

  const kepalaBrida = await prisma.user.upsert({
    where: { email: 'kepala.brida@pemda.go.id' },
    update: {
      name: 'Darius Sabon Rain, S.E., M.Ec.Dev.',
      position: 'Kepala Badan Riset dan Inovasi Daerah'
    },
    create: {
      name: 'Darius Sabon Rain, S.E., M.Ec.Dev.',
      email: 'kepala.brida@pemda.go.id',
      password: defaultPassword,
      role: 'KEPALA_BRIDA',
      institutionName: 'Badan Riset dan Inovasi Daerah (BRIDA)',
      position: 'Kepala Badan Riset dan Inovasi Daerah',
      nidnOrNip: '197505101998031005',
      phone: '08114899999'
    }
  });

  // 2.2 Akun Organisasi Perangkat Daerah (OPD)
  const opdDinkes = await prisma.user.upsert({
    where: { email: 'dinkes@pemda.go.id' },
    update: {},
    create: {
      name: 'Dinas Kesehatan',
      email: 'dinkes@pemda.go.id',
      password: defaultPassword,
      role: 'OPD',
      institutionName: 'Dinas Kesehatan Pemerintah Daerah',
      position: 'Kepala Sub Bagian Program & Perencanaan',
      phone: '081344556677'
    }
  });

  const opdBappeda = await prisma.user.upsert({
    where: { email: 'bappeda@pemda.go.id' },
    update: {},
    create: {
      name: 'Bappeda',
      email: 'bappeda@pemda.go.id',
      password: defaultPassword,
      role: 'OPD',
      institutionName: 'Badan Perencanaan Pembangunan Daerah (Bappeda)',
      position: 'Kepala Bidang Litbang & Perencanaan',
      phone: '081344889900'
    }
  });

  const opdPertanian = await prisma.user.upsert({
    where: { email: 'pertanian@pemda.go.id' },
    update: {},
    create: {
      name: 'Dinas Pertanian & Ketahanan Pangan',
      email: 'pertanian@pemda.go.id',
      password: defaultPassword,
      role: 'OPD',
      institutionName: 'Dinas Pertanian dan Ketahanan Pangan',
      position: 'Kepala Bidang Ketersediaan & Distribusi Pangan',
      phone: '081344223344'
    }
  });

  const opdPupr = await prisma.user.upsert({
    where: { email: 'pupr@pemda.go.id' },
    update: {},
    create: {
      name: 'Dinas PUPR',
      email: 'pupr@pemda.go.id',
      password: defaultPassword,
      role: 'OPD',
      institutionName: 'Dinas Pekerjaan Umum dan Penataan Ruang',
      position: 'Kepala Seksi Air Bersih & Sanitasi Lingkungan',
      phone: '081344334455'
    }
  });

  const opdDlh = await prisma.user.upsert({
    where: { email: 'dlh@pemda.go.id' },
    update: {},
    create: {
      name: 'Dinas Lingkungan Hidup',
      email: 'dlh@pemda.go.id',
      password: defaultPassword,
      role: 'OPD',
      institutionName: 'Dinas Lingkungan Hidup Daerah',
      position: 'Kepala Bidang Pengendalian Pencemaran & Konservasi',
      phone: '081344445566'
    }
  });

  const opdDkp = await prisma.user.upsert({
    where: { email: 'dkp@pemda.go.id' },
    update: {},
    create: {
      name: 'Dinas Kelautan dan Perikanan',
      email: 'dkp@pemda.go.id',
      password: defaultPassword,
      role: 'OPD',
      institutionName: 'Dinas Kelautan dan Perikanan',
      position: 'Kepala Bidang Perikanan Tangkap & Pesisir',
      phone: '081344557788'
    }
  });

  // 2.3 Akun Peneliti Akademisi (5 Universitas Terkemuka)
  const researcherUgm = await prisma.user.upsert({
    where: { email: 'peneliti@ugm.ac.id' },
    update: {},
    create: {
      name: 'Dr. Ir. Budi Santoso, M.Sc.',
      email: 'peneliti@ugm.ac.id',
      password: defaultPassword,
      role: 'PENELITI',
      institutionName: 'Pusat Studi Kebijakan & Lingkungan Universitas Gadjah Mada',
      position: 'Ketua Tim Peneliti',
      nidnOrNip: '0012058001',
      phone: '081234567890',
      department: 'Fakultas Geografi / Pusat Studi Kebijakan'
    }
  });

  const researcherItb = await prisma.user.upsert({
    where: { email: 'peneliti.itb@kampus.ac.id' },
    update: {},
    create: {
      name: 'Dr. Eng. Wahyu Pratama, S.T., M.T.',
      email: 'peneliti.itb@kampus.ac.id',
      password: defaultPassword,
      role: 'PENELITI',
      institutionName: 'Institut Teknologi Bandung (ITB)',
      position: 'Dosen & Peneliti Senior',
      nidnOrNip: '0024088203',
      phone: '081298765432',
      department: 'Sekolah Arsitektur, Perencanaan dan Pengembangan Kebijakan'
    }
  });

  const researcherIpb = await prisma.user.upsert({
    where: { email: 'peneliti.ipb@kampus.ac.id' },
    update: {},
    create: {
      name: 'Dr. Hendra Gunawan, S.Pi., M.Si.',
      email: 'peneliti.ipb@kampus.ac.id',
      password: defaultPassword,
      role: 'PENELITI',
      institutionName: 'Institut Pertanian Bogor (IPB University)',
      position: 'Kepala Laboratorium Pengolahan Hasil Laut',
      nidnOrNip: '0015037902',
      phone: '081311223344',
      department: 'Fakultas Perikanan dan Ilmu Kelautan'
    }
  });

  const researcherUncen = await prisma.user.upsert({
    where: { email: 'peneliti.uncen@kampus.ac.id' },
    update: {},
    create: {
      name: 'Dr. Maria Rahantoknam, S.ST., M.Kes.',
      email: 'peneliti.uncen@kampus.ac.id',
      password: defaultPassword,
      role: 'PENELITI',
      institutionName: 'Universitas Cenderawasih (UNCEN)',
      position: 'Ketua Jurusan Kebijakan Kesehatan',
      nidnOrNip: '0019098401',
      phone: '081388990011',
      department: 'Fakultas Kesehatan Masyarakat'
    }
  });

  const researcherUnipa = await prisma.user.upsert({
    where: { email: 'peneliti.unipa@kampus.ac.id' },
    update: {},
    create: {
      name: 'Prof. Dr. Frans Mayor, M.Si.',
      email: 'peneliti.unipa@kampus.ac.id',
      password: defaultPassword,
      role: 'PENELITI',
      institutionName: 'Universitas Papua (UNIPA)',
      position: 'Guru Besar Agroteknologi & Pangan Lokal',
      nidnOrNip: '0005067104',
      phone: '081377889922',
      department: 'Fakultas Pertanian & Peternakan'
    }
  });

  console.log('✓ Akun BRIDA (Kepala: Darius Sabon Rain, S.E., M.Ec.Dev.), OPD, dan 5 Peneliti siap.');

  // ---------------------------------------------------------------------------
  // 3. MASTER DATA STANDAR NASIONAL (RPJMD, OPD, REGULASI, DPA, BIDANG KAJIAN)
  // ---------------------------------------------------------------------------
  console.log('3. Memastikan kelengkapan seluruh kamus master data...');

  const masterFields = [
    { code: 'BKD-01', name: 'Sosial, Kependudukan & Kebudayaan', description: 'Kesejahteraan sosial, kemiskinan, dan integrasi sosial.', sortOrder: 1 },
    { code: 'BKD-02', name: 'Kesehatan Masyarakat & Penanggulangan Stunting', description: 'Pencegahan stunting, ketahanan gizi keluarga, dan mutu layanan faskes.', sortOrder: 2 },
    { code: 'BKD-03', name: 'Pendidikan, Kebudayaan & Pengembangan SDM', description: 'Pemerataan mutu pendidikan, vokasi, dan literasi daerah.', sortOrder: 3 },
    { code: 'BKD-04', name: 'Perekonomian, Perdagangan, UMKM & Keuangan Daerah', description: 'Peningkatan PAD, efisiensi rantai pasok, dan koperasi UMKM.', sortOrder: 4 },
    { code: 'BKD-05', name: 'Pertanian, Peternakan & Ketahanan Pangan Berkelanjutan', description: 'Produktivitas komoditas pangan lokal dan kedaulatan pangan wilayah.', sortOrder: 5 },
    { code: 'BKD-06', name: 'Kelautan, Perikanan & Pemberdayaan Masyarakat Pesisir', description: 'Hilirisasi hasil laut dan penguatan ekonomi nelayan pesisir.', sortOrder: 6 },
    { code: 'BKD-07', name: 'Tata Kelola Pemerintahan, Kebijakan Publik & Reformasi Birokrasi', description: 'Inovasi pelayanan publik, regulasi daerah, dan SPBE.', sortOrder: 7 },
    { code: 'BKD-08', name: 'Infrastruktur Wilayah, Permukiman & Penataan Ruang', description: 'Konektivitas transportasi, air bersih, sanitasi, dan tata ruang.', sortOrder: 8 },
    { code: 'BKD-09', name: 'Lingkungan Hidup, Kehutanan & Mitigasi Bencana Daerah', description: 'Persampahan/limbah, keanekaragaman hayati, dan mitigasi bencana.', sortOrder: 9 },
    { code: 'BKD-10', name: 'Energi Terbarukan, Sains Terapan & Transformasi Digital', description: 'Energi baru terbarukan, teknologi tepat guna, dan inovasi digital.', sortOrder: 10 }
  ];
  for (const f of masterFields) {
    await prisma.researchField.upsert({
      where: { code: f.code },
      update: { name: f.name, description: f.description, sortOrder: f.sortOrder, isActive: true },
      create: { code: f.code, name: f.name, description: f.description, sortOrder: f.sortOrder, isActive: true }
    });
  }

  const rpjmdPriorities = [
    { code: 'RPJMD-01', name: 'Penanggulangan Kemiskinan Ekstrem & Penurunan Stunting', description: 'Prioritas intervensi gizi terintegrasi, sanitasi dasar, dan perlindungan sosial.', sortOrder: 1 },
    { code: 'RPJMD-02', name: 'Kemandirian Pangan Lokal & Ketahanan Iklim', description: 'Penguatan rantai pasok pangan komoditas lokal dan pertanian berkelanjutan.', sortOrder: 2 },
    { code: 'RPJMD-03', name: 'Peningkatan Kualitas SDM, Pendidikan & Layanan Kesehatan', description: 'Pemerataan akses pendidikan vokasi daerah dan fasilitas faskes primer.', sortOrder: 3 },
    { code: 'RPJMD-04', name: 'Pemberdayaan Ekonomi Kerakyatan, UMKM & Pariwisata', description: 'Hilirisasi produk unggulan lokal dan digitalisasi UMKM desa.', sortOrder: 4 }
  ];
  for (const rp of rpjmdPriorities) {
    await prisma.masterRpjmd.upsert({
      where: { code: rp.code },
      update: { name: rp.name, description: rp.description, sortOrder: rp.sortOrder, isActive: true },
      create: { code: rp.code, name: rp.name, description: rp.description, sortOrder: rp.sortOrder, isActive: true }
    });
  }

  const masterOpds = [
    { code: 'OPD-01', shortName: 'BAPPEDA', name: 'Badan Perencanaan Pembangunan Daerah', category: 'PERENCANAAN', email: 'bappeda@pemda.go.id', sortOrder: 1 },
    { code: 'OPD-02', shortName: 'DINKES', name: 'Dinas Kesehatan', category: 'SOSIAL_SDM', email: 'dinkes@pemda.go.id', sortOrder: 2 },
    { code: 'OPD-03', shortName: 'DISDIK', name: 'Dinas Pendidikan', category: 'SOSIAL_SDM', email: 'disdik@pemda.go.id', sortOrder: 3 },
    { code: 'OPD-04', shortName: 'DPUPR', name: 'Dinas Pekerjaan Umum dan Penataan Ruang', category: 'INFRASTRUKTUR', email: 'pupr@pemda.go.id', sortOrder: 4 },
    { code: 'OPD-05', shortName: 'DISTANPANG', name: 'Dinas Pertanian dan Ketahanan Pangan', category: 'PEREKONOMIAN', email: 'pertanian@pemda.go.id', sortOrder: 5 },
    { code: 'OPD-06', shortName: 'DKP', name: 'Dinas Kelautan dan Perikanan', category: 'PEREKONOMIAN', email: 'dkp@pemda.go.id', sortOrder: 6 },
    { code: 'OPD-07', shortName: 'DISPERINDAG', name: 'Dinas Perindustrian dan Perdagangan', category: 'PEREKONOMIAN', email: 'disperindag@pemda.go.id', sortOrder: 7 },
    { code: 'OPD-08', shortName: 'DINKOP_UMKM', name: 'Dinas Koperasi dan Usaha Mikro Kecil Menengah', category: 'PEREKONOMIAN', email: 'dinkop@pemda.go.id', sortOrder: 8 },
    { code: 'OPD-09', shortName: 'DLH', name: 'Dinas Lingkungan Hidup', category: 'INFRASTRUKTUR', email: 'dlh@pemda.go.id', sortOrder: 9 },
    { code: 'OPD-10', shortName: 'DINSOS', name: 'Dinas Sosial', category: 'SOSIAL_SDM', email: 'dinsos@pemda.go.id', sortOrder: 10 },
    { code: 'OPD-11', shortName: 'DPMK', name: 'Dinas Pemberdayaan Masyarakat dan Kampung', category: 'SOSIAL_SDM', email: 'dpmk@pemda.go.id', sortOrder: 11 },
    { code: 'OPD-12', shortName: 'KESBANGPOL', name: 'Badan Kesatuan Bangsa dan Politik', category: 'TATA_KELOLA', email: 'kesbangpol@pemda.go.id', sortOrder: 12 },
    { code: 'OPD-13', shortName: 'SETDA_HUKUM', name: 'Bagian Hukum Sekretariat Daerah', category: 'TATA_KELOLA', email: 'hukum@pemda.go.id', sortOrder: 13 },
    { code: 'OPD-14', shortName: 'DP3A', name: 'Dinas Pemberdayaan Perempuan dan Perlindungan Anak', category: 'SOSIAL_SDM', email: 'dp3a@pemda.go.id', sortOrder: 14 },
    { code: 'OPD-15', shortName: 'Dinas Tenaga Kerja', name: 'Dinas Tenaga Kerja dan Transmigrasi', category: 'SOSIAL_SDM', email: 'disnaker@pemda.go.id', sortOrder: 15 },
    { code: 'OPD-16', shortName: 'Disdukcapil', name: 'Dinas Kependudukan dan Pencatatan Sipil', category: 'SOSIAL_SDM', email: 'disdukcapil@pemda.go.id', sortOrder: 16 },
    { code: 'OPD-19', shortName: 'Dinas Perkim', name: 'Dinas Perumahan dan Kawasan Permukiman', category: 'INFRASTRUKTUR', email: 'perkim@pemda.go.id', sortOrder: 19 },
    { code: 'OPD-20', shortName: 'Dinas Perhubungan', name: 'Dinas Perhubungan', category: 'INFRASTRUKTUR', email: 'dishub@pemda.go.id', sortOrder: 20 },
    { code: 'OPD-21', shortName: 'Diskominfo', name: 'Dinas Komunikasi dan Informatika', category: 'INFRASTRUKTUR', email: 'diskominfo@pemda.go.id', sortOrder: 21 }
  ];
  for (const opd of masterOpds) {
    let user = await prisma.user.findUnique({ where: { email: opd.email } });
    if (!user) {
      user = await prisma.user.create({
        data: {
          name: opd.name,
          email: opd.email,
          password: defaultPassword,
          role: 'OPD',
          institutionName: opd.name,
          position: 'Kepala Sub Bagian Program & Perencanaan',
          phone: '0813' + Math.floor(10000000 + Math.random() * 90000000)
        }
      });
    }

    await prisma.masterOpd.upsert({
      where: { code: opd.code },
      update: { name: opd.name, shortName: opd.shortName, category: opd.category, sortOrder: opd.sortOrder, userId: user.id, isActive: true },
      create: { code: opd.code, name: opd.name, shortName: opd.shortName, category: opd.category, sortOrder: opd.sortOrder, userId: user.id, isActive: true }
    });
  }

  const policyInstruments = [
    { code: 'REG-01', name: 'Peraturan Daerah (Perda)', category: 'REGULASI_DAERAH', description: 'Regulasi tertinggi daerah.', sortOrder: 1 },
    { code: 'REG-02', name: 'Peraturan Kepala Daerah (Perbup / Perwali)', category: 'REGULASI_DAERAH', description: 'Peraturan pelaksanaan turunan Perda.', sortOrder: 2 },
    { code: 'REG-03', name: 'Keputusan Kepala Daerah (SK Bupati / Walikota)', category: 'REGULASI_DAERAH', description: 'Penetapan kebijakan administratif definitif.', sortOrder: 3 },
    { code: 'REG-04', name: 'Keputusan Kepala Dinas (SK Kepala OPD)', category: 'SOP_INTERNAL', description: 'Ketetapan teknis operasional internal dinas.', sortOrder: 4 },
    { code: 'REG-05', name: 'Standar Operasional Prosedur (SOP) Teknis', category: 'SOP_INTERNAL', description: 'Pedoman alur kerja baku aparatur pelaksana.', sortOrder: 5 },
    { code: 'REG-06', name: 'Rencana Kerja Perangkat Daerah (Renja OPD / RKPD)', category: 'DOKUMEN_PERENCANAAN', description: 'Dokumen perencanaan tahunan penganggaran.', sortOrder: 6 }
  ];
  for (const pol of policyInstruments) {
    await prisma.masterPolicyInstrument.upsert({
      where: { code: pol.code },
      update: { name: pol.name, category: pol.category, description: pol.description, sortOrder: pol.sortOrder, isActive: true },
      create: { code: pol.code, name: pol.name, category: pol.category, description: pol.description, sortOrder: pol.sortOrder, isActive: true }
    });
  }

  const dpaAccounts = [
    {
      subActivityCode: '1.04.01.2.02.01',
      subActivityName: 'Penyelenggaraan Penelitian dan Pengembangan Bidang Tata Kelola Pemerintahan dan Pengkajian Peraturan',
      budgetAccountCode: '5.1.02.02.01.0026',
      budgetAccountName: 'Belanja Jasa Tenaga Ahli Riset Kebijakan & Tata Kelola Daerah',
      fiscalYear: 2026,
      sortOrder: 1
    },
    {
      subActivityCode: '1.04.01.2.02.02',
      subActivityName: 'Penyelenggaraan Penelitian dan Pengembangan Bidang Sosial Kependudukan, Kesehatan dan Pangan',
      budgetAccountCode: '5.1.02.02.01.0026',
      budgetAccountName: 'Belanja Jasa Tenaga Ahli Riset Sosial, Kesehatan dan Gizi Masyarakat',
      fiscalYear: 2026,
      sortOrder: 2
    }
  ];
  for (const dpa of dpaAccounts) {
    const exist = await prisma.masterDpaAccount.findFirst({
      where: { subActivityCode: dpa.subActivityCode, budgetAccountCode: dpa.budgetAccountCode, fiscalYear: dpa.fiscalYear }
    });
    if (!exist) {
      await prisma.masterDpaAccount.create({ data: dpa });
    }
  }

  // ---------------------------------------------------------------------------
  // 3.6 PAGU KAS INDUK APBD TA 2026
  // ---------------------------------------------------------------------------
  await prisma.fiscalBudgetCap.create({
    data: {
      fiscalYear: 2026,
      fundingSource: 'APBD_MURNI',
      totalBudgetCap: 1500000000,
      agendaAllocation: 750000000,
      initiativeAllocation: 750000000,
      notes: 'Pagu Kas Induk Belanja Litbangda APBD TA 2026 yang disahkan Kepala BRIDA.',
      createdById: kepalaBrida.id
    }
  });

  console.log('✓ Seluruh Master Data & Pagu Kas Induk 2026 siap.');

  // Helper tanggal relatif (bulan lalu, 2 bulan lalu, dst.) agar Line Chart terlihat rapi
  const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  const slaDeadline = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

  // Path berkas contoh
  const samplePdfProposal = '/uploads/proposals/dokumen_proposal_resmi.pdf';
  const samplePdfCover = '/uploads/proposals/surat_pengantar_dekanat.pdf';
  const samplePdfRab = '/uploads/proposals/rincian_rab_sbm.pdf';
  const samplePdfPakta = '/uploads/proposals/pakta_integritas_materai.pdf';
  const sampleReportPdf = '/uploads/reports/laporan_akhir_riset.pdf';
  const sampleAcademicPdf = '/uploads/reports/naskah_akademik_regulasi.pdf';
  const samplePolicyBriefPdf = '/uploads/reports/policy_brief_opd.pdf';
  const sampleProofPdf = '/uploads/responses/bukti_tindak_lanjut_opd.pdf';

  // ---------------------------------------------------------------------------
  // 4. SEEDING KEBUTUHAN RISET OPD (DEMAND HARVESTING - 4 DATA)
  // ---------------------------------------------------------------------------
  console.log('4. Membuat data Penjaringan Kebutuhan Riset OPD...');
  const needStunting = await prisma.opdResearchNeed.create({
    data: {
      needCode: 'NEED-2026-0001',
      opdUserId: opdDinkes.id,
      title: 'Kajian Intervensi Gizi Balita Berbasis Pangan Lokal Pesisir untuk Percepatan Penurunan Stunting',
      thematicArea: 'Kesehatan Masyarakat & Penanggulangan Stunting',
      urgencyBackground: 'Angka prevalensi stunting di distrik pesisir masih tinggi akibat pola makan kurang mikronutrien meskipun potensi ikan lokal melimpah.',
      expectedOutputs: 'Tersedianya formula PMT pangan lokal dan SOP pendampingan posyandu terintegrasi dalam Renja Dinkes TA 2027.',
      targetRenjaIku: 'Penurunan Prevalensi Stunting Daerah (IKU Dinkes 2026)',
      targetLocation: 'Distrik Mimika Timur dan Distrik Mimika Barat',
      targetYear: 2026,
      picName: 'dr. Hendra Wijaya',
      picPhone: '081248001101',
      priorityLevel: 'SANGAT_MENDESAK',
      status: 'CONVERTED_TO_AGENDA',
      curatorId: stafBrida.id,
      scientificFeasibility: true,
      rpjmdAlignment: 'RPJMD-01: Penanggulangan Kemiskinan Ekstrem & Penurunan Stunting',
      curatorNotes: 'Sangat relevan dengan RPJMD-01 dan IKU Dinas Kesehatan. Disetujui menjadi Agenda Riset Prioritas Daerah TA 2026.',
      reviewedAt: daysAgo(90),
      createdAt: daysAgo(95)
    }
  });

  await prisma.opdResearchNeed.create({
    data: {
      needCode: 'NEED-2026-0002',
      opdUserId: opdPertanian.id,
      title: 'Analisis Rantai Pasok Dingin (Cold Chain) Komoditas Pangan Lokal untuk Stabilitas Harga Pasar',
      thematicArea: 'Pertanian, Peternakan & Ketahanan Pangan Berkelanjutan',
      urgencyBackground: 'Tingginya susut hasil pascapanen (post-harvest loss) petani lokal akibat ketiadaan fasilitas rantai dingin.',
      expectedOutputs: 'Rekomendasi model pengelolaan gudang pendingin komunal dan skema subsidi logistik pangan.',
      targetRenjaIku: 'Peningkatan Stabilitas Harga & Cadangan Pangan Daerah',
      targetLocation: 'Distrik Mimika Baru dan Sentra Tani Sp2-Sp5',
      targetYear: 2026,
      picName: 'Ir. Yohanes Kogoya',
      picPhone: '081248001102',
      priorityLevel: 'STRATEGIS',
      status: 'IN_REVIEW',
      curatorId: reviewerBrida.id,
      scientificFeasibility: true,
      rpjmdAlignment: 'RPJMD-02: Kemandirian Pangan Lokal & Ketahanan Iklim',
      curatorNotes: 'Layak diterbitkan menjadi Agenda Riset Daerah tahap berikutnya setelah evaluasi pagu kas.',
      reviewedAt: daysAgo(15),
      createdAt: daysAgo(22)
    }
  });

  await prisma.opdResearchNeed.create({
    data: {
      needCode: 'NEED-2026-0003',
      opdUserId: opdPupr.id,
      title: 'Pemetaan Kerentanan Infrastruktur Drainase Perkotaan Menghadapi Curah Hujan Ekstrem',
      thematicArea: 'Infrastruktur Wilayah, Permukiman & Penataan Ruang',
      urgencyBackground: 'Genangan air berulang di pusat kota saat hujan lebat mengganggu mobilitas warga dan merusak badan jalan.',
      expectedOutputs: 'Peta zona prioritas normalisasi drainase dan rekomendasi teknis sumur resapan perkotaan.',
      targetRenjaIku: 'Pengurangan Titik Genangan Banjir Perkotaan (IKU PUPR 2027)',
      targetLocation: 'Distrik Mimika Baru dan Distrik Wania',
      targetYear: 2027,
      picName: 'Ir. Markus Tandi',
      picPhone: '081248001103',
      priorityLevel: 'STRATEGIS',
      status: 'SUBMITTED',
      createdAt: daysAgo(5)
    }
  });

  await prisma.opdResearchNeed.create({
    data: {
      needCode: 'NEED-2026-0004',
      opdUserId: opdDlh.id,
      title: 'Evaluasi Efektivitas Pengelolaan Limbah Cair Usaha Kuliner & Pasar Tradisional',
      thematicArea: 'Lingkungan Hidup, Kehutanan & Mitigasi Bencana Daerah',
      urgencyBackground: 'Kualitas air sungai perkotaan menurun akibat pembuangan limbah domestik dan pasar tanpa IPAL memadai.',
      expectedOutputs: 'Model IPAL komunal berbiaya rendah dan rancangan SOP pengawasan lingkungan.',
      targetRenjaIku: 'Indeks Kualitas Air Sungai Perkotaan (IKU DLH 2027)',
      targetLocation: 'Pasar Sentral Timika & Koridor Sungai Sempan',
      targetYear: 2027,
      picName: 'Siti Aminah, S.T.',
      picPhone: '081248001104',
      priorityLevel: 'RENDAH',
      status: 'REVISION_REQUESTED',
      curatorId: stafBrida.id,
      curatorNotes: 'Mohon lengkapi data titik lokasi pasar dan data hasil uji kualitas air 1 tahun terakhir.',
      reviewedAt: daysAgo(3),
      createdAt: daysAgo(10)
    }
  });

  // ---------------------------------------------------------------------------
  // 5. MEMBUAT 3 AGENDA RISET DAERAH (CALL FOR PROPOSALS)
  // ---------------------------------------------------------------------------
  console.log('5. Menerbitkan 3 Agenda Riset Daerah...');

  const agendaStunting = await prisma.researchAgenda.create({
    data: {
      originNeedId: needStunting.id,
      year: 2026,
      title: 'Strategi Percepatan Penurunan Stunting Terintegrasi Berbasis Intervensi Gizi dan Pangan Lokal Daerah',
      description: 'Kajian aksi terpadu lintas sektor (Dinas Kesehatan, Ketahanan Pangan, PUPR, dan Bappeda) untuk mengoptimalkan potensi komoditas pangan lokal dalam menekan prevalensi stunting.',
      field: 'Kesehatan Masyarakat & Penanggulangan Stunting',
      allocatedBudgetCeiling: 150000000,
      isOpen: true,
      startDate: new Date('2026-01-01'),
      endDate: new Date('2026-12-31'),
      createdById: kepalaBrida.id,
      createdAt: daysAgo(88)
    }
  });

  const agendaEkonomi = await prisma.researchAgenda.create({
    data: {
      year: 2026,
      title: 'Model Digitalisasi UMKM dan Penguatan Rantai Pasok Produk Unggulan Ekonomi Kerakyatan Daerah',
      description: 'Penelitian terapan untuk meningkatkan daya saing UMKM lokal, integrasi pemasaran digital, serta akses pembiayaan koperasi produsen daerah.',
      field: 'Perekonomian, Perdagangan, UMKM & Keuangan Daerah',
      allocatedBudgetCeiling: 175000000,
      isOpen: true,
      startDate: new Date('2026-02-01'),
      endDate: new Date('2026-12-31'),
      createdById: kepalaBrida.id,
      createdAt: daysAgo(75)
    }
  });

  const agendaMaritim = await prisma.researchAgenda.create({
    data: {
      year: 2025,
      title: 'Hilirisasi Produk Perikanan Tangkap dan Penguatan Ekonomi Masyarakat Pesisir Berkelanjutan',
      description: 'Kajian penguatan kapasitas nelayan pesisir, standar mutu olahan hasil laut, dan tata kelola koperasi perikanan daerah.',
      field: 'Kelautan, Perikanan & Pemberdayaan Masyarakat Pesisir',
      allocatedBudgetCeiling: 140000000,
      isOpen: false,
      startDate: new Date('2025-02-01'),
      endDate: new Date('2025-11-30'),
      createdById: kepalaBrida.id,
      createdAt: daysAgo(160)
    }
  });

  // ---------------------------------------------------------------------------
  // 6. PROPOSAL KOMPETITIF BERBASIS AGENDA (BERAGAM STATUS G1 -> COMPLETED)
  // ---------------------------------------------------------------------------
  console.log('6. Membuat Proposal Agenda & Inisiatif di seluruh tahapan alur kerja...');

  // 6.1 PROP-2026-0001: SUBMITTED (Menunggu Verifikasi Gerbang 1)
  await prisma.researchProposal.create({
    data: {
      proposalNumber: 'PROP-2026-0001',
      submissionType: 'AGENDA_COMPETITIVE',
      agendaId: agendaStunting.id,
      researcherId: researcherUgm.id,
      title: 'Model Intervensi Gizi Balita Berbasis Fortifikasi Tepung Sagu dan Ikan Gabus Lokal di Distrik Pesisir',
      focusArea: 'Kesehatan Masyarakat & Penanggulangan Stunting',
      targetLocation: 'Distrik Mimika Timur dan Distrik Mimika Barat',
      proposedBudget: 145000000,
      estimatedDurationMonths: 4,
      background: 'Tingginya angka stunting di wilayah pesisir belum tertangani tuntas karena pola konsumsi balita masih kekurangan mikronutrien esensial, padahal daerah memiliki biomassa sagu dan ikan gabus rawa.',
      methodology: 'Metode eksperimental kuasi dengan desain pre-post test control group pada 80 balita di 4 kampung pesisir, uji laboratorium formulasi MP-ASI sagu-ikan, dan pendampingan kader posyandu.',
      proposalFileUrl: samplePdfProposal,
      coverLetterUrl: samplePdfCover,
      rabFileUrl: samplePdfRab,
      integrityPactUrl: samplePdfPakta,
      status: 'SUBMITTED',
      submittedAt: daysAgo(2),
      slaDeadline
    }
  });

  // 6.2 PROP-2026-0002: ADMIN_REVISION (Dikembalikan G1 untuk Revisi Peneliti)
  await prisma.researchProposal.create({
    data: {
      proposalNumber: 'PROP-2026-0002',
      submissionType: 'AGENDA_COMPETITIVE',
      agendaId: agendaStunting.id,
      researcherId: researcherItb.id,
      title: 'Optimalisasi Konvergensi Program Sanitasi Total Berbasis Masyarakat (STBM) dalam Pencegahan Stunting',
      focusArea: 'Infrastruktur Wilayah, Permukiman & Penataan Ruang',
      targetLocation: 'Distrik Wania dan Distrik Kuala Kencana',
      proposedBudget: 135000000,
      estimatedDurationMonths: 3,
      background: 'Intervensi gizi sering terkendala sanitasi lingkungan dan akses air bersih yang memicu diare kronis pada balita.',
      methodology: 'Pemetaan titik sanitasi berbasis GIS dan survei epidemiologis 120 kepala keluarga serta penyusunan SOP sanitasi.',
      proposalFileUrl: samplePdfProposal,
      coverLetterUrl: null, // sengaja kosong agar realistis diminta revisi
      rabFileUrl: samplePdfRab,
      integrityPactUrl: samplePdfPakta,
      status: 'ADMIN_REVISION',
      adminCheckedById: stafBrida.id,
      adminCheckSuratPengantar: false,
      adminCheckSusunanTim: true,
      adminCheckKesesuaianRab: true,
      adminCheckPaktaIntegritas: true,
      adminDuplicateStatus: 'REVISION_REQUIRED',
      adminDuplicateNotes: 'Berkas Surat Pengantar Pimpinan Lembaga belum dilampirkan. Mohon unggah ulang Surat Pengantar resmi bertandatangan & stempel untuk melanjutkan ke Gerbang 2.',
      adminCheckedAt: daysAgo(4),
      submittedAt: daysAgo(8),
      slaDeadline
    }
  });

  // 6.3 PROP-2026-0003: ADMIN_PASSED (Antrean Gerbang 2 Reviewer)
  await prisma.researchProposal.create({
    data: {
      proposalNumber: 'PROP-2026-0003',
      submissionType: 'AGENDA_COMPETITIVE',
      agendaId: agendaStunting.id,
      researcherId: researcherIpb.id,
      title: 'Pemberian Makanan Tambahan (PMT) Berbahan Dasar Protein Laut Segar Terhadap Pertumbuhan Balita Wasting',
      focusArea: 'Kelautan, Perikanan & Pemberdayaan Masyarakat Pesisir',
      targetLocation: 'Distrik Mimika Tengah',
      proposedBudget: 140000000,
      estimatedDurationMonths: 4,
      background: 'Wilayah perairan kaya tangkapan ikan bernilai omega-3 tinggi, namun pemanfaatannya untuk PMT balita masih rendah.',
      methodology: 'Riset aksi partisipatif (PAR) pembuatan konsentrat protein ikan lokal dan evaluasi antropometri balita.',
      proposalFileUrl: samplePdfProposal,
      coverLetterUrl: samplePdfCover,
      rabFileUrl: samplePdfRab,
      integrityPactUrl: samplePdfPakta,
      status: 'ADMIN_PASSED',
      adminCheckedById: stafBrida.id,
      adminCheckSuratPengantar: true,
      adminCheckSusunanTim: true,
      adminCheckKesesuaianRab: true,
      adminCheckPaktaIntegritas: true,
      adminDuplicateStatus: 'UNIQUE',
      adminDuplicateCheck: true,
      adminRpjmdThematicTag: 'Penanggulangan Kemiskinan Ekstrem & Penurunan Stunting',
      adminCrossCuttingOpdTags: 'Dinas Kesehatan, Dinas Kelautan dan Perikanan',
      adminDuplicateNotes: 'Seluruh 4 berkas administrasi lengkap, sah, dan topik terverifikasi orisinil. Diteruskan ke Tim Reviewer Gerbang 2.',
      opdReviewerId: reviewerBrida.id,
      adminCheckedAt: daysAgo(12),
      submittedAt: daysAgo(18),
      slaDeadline
    }
  });

  // 6.4 PROP-2026-0004: REVIEW_PASSED (Antrean Gerbang 3 Kepala BRIDA)
  await prisma.researchProposal.create({
    data: {
      proposalNumber: 'PROP-2026-0004',
      submissionType: 'AGENDA_COMPETITIVE',
      agendaId: agendaStunting.id,
      researcherId: researcherUncen.id,
      title: 'Evaluasi Efektivitas Tata Kelola Alokasi Dana Desa (ADD) dalam Intervensi Penurunan Stunting Terintegrasi',
      focusArea: 'Tata Kelola Pemerintahan, Kebijakan Publik & Reformasi Birokrasi',
      targetLocation: 'Distrik Jita dan Distrik Agimuga',
      proposedBudget: 120000000,
      estimatedDurationMonths: 3,
      background: 'Pelaksanaan anggaran Dana Desa untuk konvergensi stunting di kampung pedalaman sering tumpang tindih dengan program dinas.',
      methodology: 'Mixed methods, audit kepatuhan penganggaran 15 kampung percontohan, FGD lintas aparat, dan draf Perbup.',
      proposalFileUrl: samplePdfProposal,
      coverLetterUrl: samplePdfCover,
      rabFileUrl: samplePdfRab,
      integrityPactUrl: samplePdfPakta,
      status: 'REVIEW_PASSED',
      adminCheckedById: stafBrida.id,
      adminCheckSuratPengantar: true,
      adminCheckSusunanTim: true,
      adminCheckKesesuaianRab: true,
      adminCheckPaktaIntegritas: true,
      adminDuplicateStatus: 'UNIQUE',
      adminDuplicateCheck: true,
      adminRpjmdThematicTag: 'Penanggulangan Kemiskinan Ekstrem & Penurunan Stunting',
      adminCrossCuttingOpdTags: 'Dinas Kesehatan, Bappeda',
      adminDuplicateNotes: 'Berkas lengkap dan tidak terindikasi duplikasi.',
      adminCheckedAt: daysAgo(25),
      opdReviewerId: reviewerBrida.id,
      scoreScientificQuality: 86,
      scoreOpdRelevance: 90,
      scorePolicyApplicability: 88,
      scoreBudgetFeasibility: 84,
      opdRelevanceScore: 87.6,
      reviewerRecommendation: 'RECOMMENDED',
      opdRelevanceNotes: 'Substansi kajian sangat tajam dan langsung menjawab kebutuhan sinkronisasi anggaran desa dan Renja Dinkes.',
      opdReviewedAt: daysAgo(10),
      submittedAt: daysAgo(35),
      slaDeadline
    }
  });

  // 6.5 PROP-2026-0005: REJECTED_DUPLICATE (Gugur Gerbang 1 - Arsip Berkas Dikembalikan)
  await prisma.researchProposal.create({
    data: {
      proposalNumber: 'PROP-2026-0005',
      submissionType: 'AGENDA_COMPETITIVE',
      agendaId: agendaStunting.id,
      researcherId: researcherUnipa.id,
      title: 'Kajian Pola Konsumsi Sagu dan Gizi Balita di Wilayah Pesisir Tahun Anggaran 2026',
      focusArea: 'Sosial, Kependudukan & Kebudayaan',
      targetLocation: 'Distrik Mimika Baru',
      proposedBudget: 148000000,
      estimatedDurationMonths: 4,
      background: 'Mengamati hubungan pola konsumsi olahan sagu tradisional dengan pertumbuhan balita.',
      methodology: 'Studi observasional kohort prospektif selama 12 minggu.',
      proposalFileUrl: samplePdfProposal,
      coverLetterUrl: samplePdfCover,
      rabFileUrl: samplePdfRab,
      integrityPactUrl: samplePdfPakta,
      status: 'REJECTED_DUPLICATE',
      adminCheckedById: stafBrida.id,
      adminCheckSuratPengantar: true,
      adminCheckSusunanTim: true,
      adminCheckKesesuaianRab: false,
      adminCheckPaktaIntegritas: true,
      adminDuplicateStatus: 'DUPLICATE',
      adminDuplicateCheck: false,
      adminDuplicateNotes: 'Judul dan ruang lingkup terindikasi duplikat dengan kajian terdahulu yang telah didanai BRIDA. Usulan digugurkan pada Gerbang 1.',
      adminCheckedAt: daysAgo(28),
      submittedAt: daysAgo(38),
      slaDeadline
    }
  });

  // 6.6 PROP-2026-0006 (Agenda Ekonomi): CONTRACT_SIGNED (Riset Aktif Berjalan)
  const propContractSigned = await prisma.researchProposal.create({
    data: {
      proposalNumber: 'PROP-2026-0006',
      submissionType: 'AGENDA_COMPETITIVE',
      agendaId: agendaEkonomi.id,
      researcherId: researcherUgm.id,
      title: 'Model Digitalisasi Pemasaran UMKM Pangan Olahan dan Koperasi Produsen Daerah',
      focusArea: 'Perekonomian, Perdagangan, UMKM & Keuangan Daerah',
      targetLocation: 'Distrik Mimika Baru dan Wania',
      proposedBudget: 165000000,
      headApprovedBudget: 160000000,
      estimatedDurationMonths: 4,
      background: 'UMKM lokal memiliki produk unggulan namun kesulitan menembus pasar modern akibat lemahnya branding dan sistem pembayaran digital.',
      methodology: 'Value Chain Analysis, pendampingan onboarding e-katalog lokal pada 40 UMKM, dan penyusunan SOP koperasi digital.',
      proposalFileUrl: samplePdfProposal,
      coverLetterUrl: samplePdfCover,
      rabFileUrl: samplePdfRab,
      integrityPactUrl: samplePdfPakta,
      status: 'CONTRACT_SIGNED',
      adminCheckedById: stafBrida.id,
      adminCheckSuratPengantar: true,
      adminCheckSusunanTim: true,
      adminCheckKesesuaianRab: true,
      adminCheckPaktaIntegritas: true,
      adminDuplicateStatus: 'UNIQUE',
      adminDuplicateCheck: true,
      adminRpjmdThematicTag: 'Pemberdayaan Ekonomi Kerakyatan, UMKM & Pariwisata',
      adminCheckedAt: daysAgo(55),
      opdReviewerId: reviewerBrida.id,
      scoreScientificQuality: 88,
      scoreOpdRelevance: 92,
      scorePolicyApplicability: 87,
      scoreBudgetFeasibility: 85,
      opdRelevanceScore: 88.85,
      reviewerRecommendation: 'RECOMMENDED',
      opdRelevanceNotes: 'Sangat relevan dengan target digitalisasi UMKM daerah.',
      opdReviewedAt: daysAgo(45),
      headApprovedById: kepalaBrida.id,
      headDecisionNotes: 'Disetujui sebagai pemenang Agenda Ekonomi dengan penyesuaian pagu DPA Rp 160.000.000.',
      headDecidedAt: daysAgo(35),
      submittedAt: daysAgo(65),
      slaDeadline
    }
  });

  await prisma.kakDocument.create({
    data: {
      proposalId: propContractSigned.id,
      kakNumber: 'KAK/BRIDA/2026/0006',
      rkaNumber: '1.04.01.2.02.01 / 5.1.02.02.01.0026',
      title: 'KAK: Model Digitalisasi Pemasaran UMKM Pangan Olahan dan Koperasi Produsen Daerah',
      background: 'UMKM lokal memerlukan penguatan pemasaran digital dan tata kelola koperasi produsen.',
      objective: 'Menghasilkan model e-katalog lokal dan SOP koperasi digital bagi 40 UMKM binaan.',
      scope: 'Distrik Mimika Baru dan Distrik Wania selama 4 bulan pelaksanaan riset terapan.',
      deliverables: 'Laporan Akhir Riset, Naskah Akademik/SOP Koperasi Digital, dan Policy Brief.',
      allocatedBudget: 160000000,
      pdfFileUrl: samplePdfProposal,
      rkaFileUrl: samplePdfRab,
      signedById: kepalaBrida.id
    }
  });

  await prisma.contractDocument.create({
    data: {
      proposalId: propContractSigned.id,
      contractNumber: 'PKS/BRIDA/2026/0006',
      contractValue: 160000000,
      draftContractUrl: samplePdfProposal,
      signedContractUrl: samplePdfProposal,
      isSigned: true,
      signedUploadedAt: daysAgo(24)
    }
  });

  // 6.7 PROP-2026-0007 (Agenda Ekonomi): RESULTS_SUBMITTED (Menunggu Pengesahan Laporan Akhir Kepala BRIDA)
  const propResultsSubmitted = await prisma.researchProposal.create({
    data: {
      proposalNumber: 'PROP-2026-0007',
      submissionType: 'AGENDA_COMPETITIVE',
      agendaId: agendaEkonomi.id,
      researcherId: researcherUnipa.id,
      title: 'Hilirisasi Komoditas Kopi Arabika Dataran Tinggi Melalui Penguatan Rantai Pasok Koperasi',
      focusArea: 'Perekonomian, Perdagangan, UMKM & Keuangan Daerah',
      targetLocation: 'Distrik Alama dan Distrik Bela',
      proposedBudget: 150000000,
      headApprovedBudget: 150000000,
      estimatedDurationMonths: 4,
      background: 'Petani kopi dataran tinggi belum memiliki unit pengolahan pascapanen terstandar sehingga harga jual rendah.',
      methodology: 'Value Chain Analysis (VCA), uji cita rasa standar SCAA, dan perumusan MoU kemitraan koperasi.',
      proposalFileUrl: samplePdfProposal,
      coverLetterUrl: samplePdfCover,
      rabFileUrl: samplePdfRab,
      integrityPactUrl: samplePdfPakta,
      status: 'RESULTS_SUBMITTED',
      adminCheckedById: stafBrida.id,
      adminCheckSuratPengantar: true,
      adminCheckSusunanTim: true,
      adminCheckKesesuaianRab: true,
      adminCheckPaktaIntegritas: true,
      adminDuplicateStatus: 'UNIQUE',
      adminDuplicateCheck: true,
      adminCheckedAt: daysAgo(85),
      opdReviewerId: reviewerBrida.id,
      opdRelevanceScore: 86.5,
      reviewerRecommendation: 'RECOMMENDED',
      opdReviewedAt: daysAgo(75),
      headApprovedById: kepalaBrida.id,
      headDecidedAt: daysAgo(68),
      submittedAt: daysAgo(95),
      slaDeadline
    }
  });

  await prisma.researchResult.create({
    data: {
      proposalId: propResultsSubmitted.id,
      finalTitle: 'Laporan Akhir: Model Hilirisasi Kopi Arabika Dataran Tinggi Berbasis Koperasi Produsen',
      abstract: 'Kajian menemukan bahwa pembentukan unit wet-mill terpadu di tingkat distrik meningkatkan nilai tambah petani hingga 42% dan siap diintegrasikan ke program Dinas Koperasi & UMKM.',
      finalReportFileUrl: sampleReportPdf,
      academicPaperFileUrl: sampleAcademicPdf,
      policyBriefFileUrl: samplePolicyBriefPdf,
      submittedAt: daysAgo(3)
    }
  });

  // 6.8 PROP-2025-0001 (Agenda Maritim TA 2025): COMPLETED (Tuntas Paripurna sampai Tindak Lanjut OPD)
  const propCompleted = await prisma.researchProposal.create({
    data: {
      proposalNumber: 'PROP-2025-0001',
      submissionType: 'AGENDA_COMPETITIVE',
      agendaId: agendaMaritim.id,
      researcherId: researcherIpb.id,
      title: 'Model Penguatan Rantai Dingin (Cold Chain) dan Standar Mutu Hasil Tangkapan Nelayan Pesisir',
      focusArea: 'Kelautan, Perikanan & Pemberdayaan Masyarakat Pesisir',
      targetLocation: 'Distrik Mimika Timur dan Poumako',
      proposedBudget: 138000000,
      headApprovedBudget: 138000000,
      estimatedDurationMonths: 4,
      background: 'Tingginya penurunan mutu ikan tangkapan nelayan tradisional akibat keterbatasan es curah dan gudang beku di pelabuhan pendaratan ikan.',
      methodology: 'Survei rantai dingin pelabuhan perikanan, analisis titik kritis mutu ikan, dan perumusan SOP tata kelola cold storage.',
      proposalFileUrl: samplePdfProposal,
      coverLetterUrl: samplePdfCover,
      rabFileUrl: samplePdfRab,
      integrityPactUrl: samplePdfPakta,
      status: 'COMPLETED',
      adminCheckedById: stafBrida.id,
      adminCheckSuratPengantar: true,
      adminCheckSusunanTim: true,
      adminCheckKesesuaianRab: true,
      adminCheckPaktaIntegritas: true,
      adminDuplicateStatus: 'UNIQUE',
      adminDuplicateCheck: true,
      adminRpjmdThematicTag: 'Pemberdayaan Ekonomi Kerakyatan, UMKM & Pariwisata',
      adminCheckedAt: daysAgo(150),
      opdReviewerId: reviewerBrida.id,
      scoreScientificQuality: 90,
      scoreOpdRelevance: 92,
      scorePolicyApplicability: 89,
      scoreBudgetFeasibility: 88,
      opdRelevanceScore: 90.15,
      reviewerRecommendation: 'RECOMMENDED',
      opdReviewedAt: daysAgo(140),
      headApprovedById: kepalaBrida.id,
      headDecisionNotes: 'Disahkan sebagai pemenang utama TA 2025.',
      headDecidedAt: daysAgo(130),
      submittedAt: daysAgo(160),
      slaDeadline
    }
  });

  const resCompleted = await prisma.researchResult.create({
    data: {
      proposalId: propCompleted.id,
      finalTitle: 'Laporan Akhir: Model Tata Kelola Cold Chain Pelabuhan Perikanan Pesisir Berkelanjutan',
      abstract: 'Penerapan sistem rantai dingin terpadu menurunkan susut mutu ikan dari 28% menjadi di bawah 7% serta meningkatkan pendapatan nelayan pesisir.',
      finalReportFileUrl: sampleReportPdf,
      academicPaperFileUrl: sampleAcademicPdf,
      policyBriefFileUrl: samplePolicyBriefPdf,
      submittedAt: daysAgo(45),
      isApprovedByHead: true,
      headApprovalNotes: 'Laporan akhir, naskah akademik, dan policy brief disetujui untuk repositori dan tindak lanjut OPD.',
      headApprovedAt: daysAgo(42)
    }
  });

  const recCompleted = await prisma.policyRecommendation.create({
    data: {
      proposalId: propCompleted.id,
      resultId: resCompleted.id,
      recommendationCode: 'REK-2025-0001',
      title: 'Integrasi Pembangunan Mini Cold Storage & SOP Penanganan Mutu Ikan di Pelabuhan Pesisir',
      sector: 'Kelautan, Perikanan & Pemberdayaan Masyarakat Pesisir',
      description: 'Dinas Kelautan dan Perikanan bersama Bappeda mengintegrasikan pengadaan unit es curah dan pelatihan penanganan higienis hasil tangkapan ke dalam Renja TA 2026/2027.',
      targetOpdName: 'Dinas Kelautan dan Perikanan, Bappeda',
      expectedOutcome: 'Menurunkan angka susut mutu ikan tangkapan dan menjaga stabilitas pasokan protein daerah.'
    }
  });

  const dispDkp = await prisma.opdDisposition.create({
    data: {
      proposalId: propCompleted.id,
      opdUserId: opdDkp.id,
      dispositionNumber: 'DISP/BRIDA/2025/0001',
      urgency: 'SEGERA',
      notes: 'Mohon hasil kajian rantai dingin perikanan ini segera diintegrasikan ke dalam sub-kegiatan Renja Dinas Kelautan dan Perikanan.',
      status: 'RESPONDED',
      forwardedAt: daysAgo(40)
    }
  });

  await prisma.opdActionResponse.create({
    data: {
      dispositionId: dispDkp.id,
      recommendationId: recCompleted.id,
      opdUserId: opdDkp.id,
      policyForm: 'Renja/RKPD',
      targetImplementationYear: 2026,
      actionPlanDetails: 'Telah dialokasikan sub-kegiatan pengadaan sarana rantai dingin dan penyusunan SOP penanganan mutu hasil tangkapan nelayan pada Renja DKP TA 2026.',
      proofFileUrl: sampleProofPdf,
      respondedAt: daysAgo(20)
    }
  });

  // ---------------------------------------------------------------------------
  // 7. PROPOSAL INISIATIF MANDIRI (INITIATIVE) DI BERBAGAI TAHAPAN
  // ---------------------------------------------------------------------------
  console.log('7. Membuat Proposal Inisiatif Mandiri multi-tahap...');

  // 7.1 SUBMITTED
  await prisma.researchProposal.create({
    data: {
      proposalNumber: 'PROP-2026-0008',
      submissionType: 'INITIATIVE',
      agendaId: null,
      researcherId: researcherItb.id,
      title: 'Rancang Bangun Pembangkit Listrik Pikohidro Portabel Berbasis Turbin Aliran Silang untuk Kampung Terisolir',
      focusArea: 'Energi Terbarukan, Sains Terapan & Transformasi Digital',
      targetLocation: 'Distrik Tembagapura dan Distrik Hoya',
      proposedBudget: 95000000,
      estimatedDurationMonths: 4,
      background: 'Keterisolasian geografis wilayah pegunungan menyulitkan jaringan PLN menjangkau kampung terpencil, padahal tersedia arus sungai deras sepanjang tahun.',
      methodology: 'Rekayasa purwarupa turbin pikohidro 500-1000 Watt tahan korosi, uji debit sungai, dan instalasi percontohan.',
      proposalFileUrl: samplePdfProposal,
      coverLetterUrl: samplePdfCover,
      rabFileUrl: samplePdfRab,
      integrityPactUrl: samplePdfPakta,
      status: 'SUBMITTED',
      submittedAt: daysAgo(4),
      slaDeadline
    }
  });

  // 7.2 ADMIN_PASSED (Menunggu Gerbang 2)
  await prisma.researchProposal.create({
    data: {
      proposalNumber: 'PROP-2026-0009',
      submissionType: 'INITIATIVE',
      agendaId: null,
      researcherId: researcherUgm.id,
      title: 'Strategi Pengelolaan Sampah Perkotaan Terpadu Melalui Sirkular Ekonomi Berbasis Bank Sampah Unit',
      focusArea: 'Lingkungan Hidup, Kehutanan & Mitigasi Bencana Daerah',
      targetLocation: 'Distrik Mimika Baru',
      proposedBudget: 78000000,
      estimatedDurationMonths: 3,
      background: 'Volume timbulan sampah pasar dan rumah tangga melebihi daya tampung harian TPA sehingga berisiko mencemari lingkungan.',
      methodology: 'Karakterisasi komposisi sampah SNI 19-3964-1994, pemodelan bank sampah digital, dan penyusunan draf SOP pemilahan hulu.',
      proposalFileUrl: samplePdfProposal,
      coverLetterUrl: samplePdfCover,
      rabFileUrl: samplePdfRab,
      integrityPactUrl: samplePdfPakta,
      status: 'ADMIN_PASSED',
      adminCheckedById: stafBrida.id,
      adminCheckSuratPengantar: true,
      adminCheckSusunanTim: true,
      adminCheckKesesuaianRab: true,
      adminCheckPaktaIntegritas: true,
      adminDuplicateStatus: 'UNIQUE',
      adminDuplicateCheck: true,
      adminRpjmdThematicTag: 'Kemandirian Pangan Lokal & Ketahanan Iklim',
      adminCrossCuttingOpdTags: 'Dinas Lingkungan Hidup',
      adminDuplicateNotes: 'Administrasi lengkap dan orisinil.',
      opdReviewerId: reviewerBrida.id,
      adminCheckedAt: daysAgo(14),
      submittedAt: daysAgo(22),
      slaDeadline
    }
  });

  // 7.3 REVIEW_PASSED (Menunggu Putusan Kepala BRIDA G3)
  await prisma.researchProposal.create({
    data: {
      proposalNumber: 'PROP-2026-0010',
      submissionType: 'INITIATIVE',
      agendaId: null,
      researcherId: researcherUncen.id,
      title: 'Penguatan Peran Lembaga Musyawarah Adat dalam Mediasi Sengketa Tanah untuk Kepastian Investasi Daerah',
      focusArea: 'Tata Kelola Pemerintahan, Kebijakan Publik & Reformasi Birokrasi',
      targetLocation: 'Distrik Kuala Kencana dan Iwaka',
      proposedBudget: 79000000,
      estimatedDurationMonths: 3,
      background: 'Ketidakpastian batas hak ulayat sering menghambat pembangunan infrastruktur strategis daerah.',
      methodology: 'Socio-legal research, participatory boundary mapping, dan perumusan draf rekomendasi Perbup Mediasi Adat.',
      proposalFileUrl: samplePdfProposal,
      coverLetterUrl: samplePdfCover,
      rabFileUrl: samplePdfRab,
      integrityPactUrl: samplePdfPakta,
      status: 'REVIEW_PASSED',
      adminCheckedById: stafBrida.id,
      adminCheckSuratPengantar: true,
      adminCheckSusunanTim: true,
      adminCheckKesesuaianRab: true,
      adminCheckPaktaIntegritas: true,
      adminDuplicateStatus: 'UNIQUE',
      adminDuplicateCheck: true,
      adminCheckedAt: daysAgo(30),
      opdReviewerId: reviewerBrida.id,
      scoreScientificQuality: 85,
      scoreOpdRelevance: 88,
      scorePolicyApplicability: 86,
      scoreBudgetFeasibility: 82,
      opdRelevanceScore: 85.85,
      reviewerRecommendation: 'RECOMMENDED',
      opdRelevanceNotes: 'Sangat relevan untuk kepastian hukum tata ruang dan investasi daerah.',
      opdReviewedAt: daysAgo(15),
      submittedAt: daysAgo(40),
      slaDeadline
    }
  });

  // 7.4 FORWARDED_TO_OPD (Sudah Disahkan & Didisposisikan ke DLH + Bappeda, DLH sudah melapor, Bappeda menunggu)
  const propForwarded = await prisma.researchProposal.create({
    data: {
      proposalNumber: 'PROP-2026-0011',
      submissionType: 'INITIATIVE',
      agendaId: null,
      researcherId: researcherIpb.id,
      title: 'Kajian Daya Dukung Lingkungan dan Valuasi Ekonomi Jasa Ekosistem Hutan Mangrove Pesisir',
      focusArea: 'Lingkungan Hidup, Kehutanan & Mitigasi Bencana Daerah',
      targetLocation: 'Pesisir Distrik Mimika Barat Jauh',
      proposedBudget: 88000000,
      headApprovedBudget: 88000000,
      estimatedDurationMonths: 3,
      background: 'Kerusakan hutan mangrove mengancam garis pantai dari abrasi dan menurunkan hasil tangkapan kepiting bakau.',
      methodology: 'Travel Cost Method, pemetaan citra Sentinel-2, dan perumusan zonasi lindung mangrove pesisir.',
      proposalFileUrl: samplePdfProposal,
      coverLetterUrl: samplePdfCover,
      rabFileUrl: samplePdfRab,
      integrityPactUrl: samplePdfPakta,
      status: 'FORWARDED_TO_OPD',
      adminCheckedById: stafBrida.id,
      adminCheckSuratPengantar: true,
      adminCheckSusunanTim: true,
      adminCheckKesesuaianRab: true,
      adminCheckPaktaIntegritas: true,
      adminDuplicateStatus: 'UNIQUE',
      adminDuplicateCheck: true,
      adminCheckedAt: daysAgo(105),
      opdReviewerId: reviewerBrida.id,
      opdRelevanceScore: 89.0,
      reviewerRecommendation: 'RECOMMENDED',
      opdReviewedAt: daysAgo(92),
      headApprovedById: kepalaBrida.id,
      headDecidedAt: daysAgo(85),
      submittedAt: daysAgo(115),
      slaDeadline
    }
  });

  const resForwarded = await prisma.researchResult.create({
    data: {
      proposalId: propForwarded.id,
      finalTitle: 'Laporan Akhir: Zonasi Perlindungan dan Valuasi Jasa Ekosistem Mangrove Pesisir',
      abstract: 'Nilai ekonomi total jasa ekosistem mangrove pesisir mencapai Rp 14,2 Miliar/tahun; direkomendasikan penetapan zona lindung pesisir pada RTRW.',
      finalReportFileUrl: sampleReportPdf,
      academicPaperFileUrl: sampleAcademicPdf,
      policyBriefFileUrl: samplePolicyBriefPdf,
      submittedAt: daysAgo(25),
      isApprovedByHead: true,
      headApprovalNotes: 'Laporan akhir disahkan Kepala BRIDA untuk didisposisikan ke DLH dan Bappeda.',
      headApprovedAt: daysAgo(18)
    }
  });

  const recMangrove = await prisma.policyRecommendation.create({
    data: {
      proposalId: propForwarded.id,
      resultId: resForwarded.id,
      recommendationCode: 'REK-2026-0011',
      title: 'Penetapan Zona Lindung Mangrove Pesisir & Skema Pengawasan Berbasis Masyarakat',
      sector: 'Lingkungan Hidup, Kehutanan & Mitigasi Bencana Daerah',
      description: 'DLH dan Bappeda mengintegrasikan peta zonasi lindung mangrove ke dalam dokumen perencanaan wilayah dan pengawasan pesisir.',
      targetOpdName: 'Dinas Lingkungan Hidup, Bappeda',
      expectedOutcome: 'Menekan laju abrasi pantai dan menjaga ekosistem kepiting bakau masyarakat.'
    }
  });

  await prisma.opdDisposition.create({
    data: {
      proposalId: propForwarded.id,
      opdUserId: opdBappeda.id,
      dispositionNumber: 'DISP/BRIDA/2026/0011',
      urgency: 'SEGERA',
      notes: 'Mohon Bappeda menelaah integrasi peta zonasi mangrove ke dalam peninjauan rencana tata ruang wilayah.',
      status: 'SENT',
      forwardedAt: daysAgo(14)
    }
  });

  const dispDlh = await prisma.opdDisposition.create({
    data: {
      proposalId: propForwarded.id,
      opdUserId: opdDlh.id,
      dispositionNumber: 'DISP/BRIDA/2026/0011',
      urgency: 'SEGERA',
      notes: 'Mohon DLH menindaklanjuti rekomendasi rehabilitasi mangrove dan pengawasan pesisir.',
      status: 'RESPONDED',
      forwardedAt: daysAgo(14)
    }
  });

  await prisma.opdActionResponse.create({
    data: {
      dispositionId: dispDlh.id,
      recommendationId: recMangrove.id,
      opdUserId: opdDlh.id,
      policyForm: 'SOP Teknis',
      targetImplementationYear: 2027,
      actionPlanDetails: 'Dinas Lingkungan Hidup menyusun SOP patroli pengawasan kawasan mangrove bersama kelompok masyarakat pesisir dan mengusulkan pembibitan bakau di Renja TA 2027.',
      proofFileUrl: sampleProofPdf,
      respondedAt: daysAgo(6)
    }
  });

  // ---------------------------------------------------------------------------
  // 8. SEEDING ARSIP REPOSITORI PRA-SI PELITA (LEGACY ARCHIVES - 3 DATA)
  // ---------------------------------------------------------------------------
  console.log('8. Menambahkan 3 Arsip Penelitian Terdahulu (Pra-SI PELITA) ke Repositori...');
  const legacyArchives = [
    {
      archiveCode: 'ARSIP-2024-0001',
      title: 'Kajian Potensi Pengembangan Ekonomi Kreatif dan Pariwisata Budaya Suku Pesisir',
      researcherName: 'Dr. Yohanes Kobogoyauw, M.Si.',
      institutionName: 'Universitas Cenderawasih',
      focusArea: 'Perekonomian, Perdagangan, UMKM & Keuangan Daerah',
      year: 2024,
      abstractText: 'Pemetaan sentra seni ukir, tenun, dan kuliner tradisional sebagai daya tarik wisata budaya daerah beserta model tata kelola desa wisata.',
      finalReportUrl: sampleReportPdf,
      academicPaperUrl: sampleAcademicPdf,
      policyBriefUrl: samplePolicyBriefPdf
    },
    {
      archiveCode: 'ARSIP-2024-0002',
      title: 'Evaluasi Ketersediaan Sarana Air Bersih dan Sanitasi Dasar Sekolah Dasar Wilayah Pedalaman',
      researcherName: 'Ir. Ratna Dewi Puspitasari, M.T.',
      institutionName: 'Balitbangda Provinsi',
      focusArea: 'Infrastruktur Wilayah, Permukiman & Penataan Ruang',
      year: 2024,
      abstractText: 'Audit teknis fasilitas air bersih pada 24 SD wilayah pedalaman dan rekomendasi desain penampungan air hujan komunal ramah biaya.',
      finalReportUrl: sampleReportPdf,
      academicPaperUrl: null,
      policyBriefUrl: samplePolicyBriefPdf
    },
    {
      archiveCode: 'ARSIP-2023-0001',
      title: 'Kajian Ketahanan Pangan Rumah Tangga Berbasis Komoditas Umbi-Umbian dan Sagu Lokal',
      researcherName: 'Prof. Dr. Frans Mayor, M.Si.',
      institutionName: 'Universitas Papua (UNIPA)',
      focusArea: 'Pertanian, Peternakan & Ketahanan Pangan Berkelanjutan',
      year: 2023,
      abstractText: 'Analisis cadangan pangan lokal dan strategi diversifikasi olahan pangan pokok non-beras untuk mengurangi ketergantungan pasokan luar daerah.',
      finalReportUrl: sampleReportPdf,
      academicPaperUrl: sampleAcademicPdf,
      policyBriefUrl: null
    }
  ];

  for (const arc of legacyArchives) {
    await prisma.researchArchive.create({
      data: {
        ...arc,
        uploadedById: kepalaBrida.id
      }
    });
  }

  console.log('===============================================================');
  console.log('✓ RESET & SEEDING SELESAI 100% SUKSES!');
  console.log('  Kepala BRIDA : Darius Sabon Rain, S.E., M.Ec.Dev.');
  console.log('  Pagu Kas 2026: Rp 1.500.000.000');
  console.log('  Kebutuhan OPD: 4 Data (SUBMITTED, REVISION_REQUESTED, IN_REVIEW, CONVERTED_TO_AGENDA)');
  console.log('  Agenda Riset : 3 Agenda (2 Aktif TA 2026, 1 Selesai TA 2025)');
  console.log('  Proposal     : 11 Proposal (lengkap dari SUBMITTED, ADMIN_REVISION, G2, G3, KAK/Kontrak, hingga COMPLETED)');
  console.log('  Arsip Repo   : 3 Arsip Pra-SI PELITA + 2 Riset SI PELITA');
  console.log('===============================================================');
}

main()
  .catch((e) => {
    console.error('Error saat seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
