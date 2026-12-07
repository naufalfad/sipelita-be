const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('===============================================================');
  console.log('--- RESET & SEEDING SI PELITA (SETUP AWAL / APLIKASI BARU) ---');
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

  console.log('===============================================================');
  console.log('✓ RESET & SEEDING SETUP AWAL SELESAI 100% SUKSES!');
  console.log('  Kepala BRIDA : Darius Sabon Rain, S.E., M.Ec.Dev.');
  console.log('  Pagu Kas 2026: Rp 1.500.000.000');
  console.log('  Transaksi    : 0 (Bersih seperti aplikasi baru)');
  console.log('  Repositori   : Jalankan `npm run seed:archives` untuk mengisi arsip-terdahulu');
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
