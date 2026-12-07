const express = require('express');
const {
  listRepository,
  createArchive,
  deleteArchive
} = require('./repository.controller');
const { authenticate, authorizeRoles } = require('../../middlewares/auth.middleware');
const upload = require('../../middlewares/upload.middleware');

const router = express.Router();

// Endpoint publik (tanpa login) untuk tabel repositori di Landing Page
router.get('/public', listRepository);

// Semua user terautentikasi dapat melihat repositori hasil penelitian
router.get('/', authenticate, listRepository);

// Unggah & hapus arsip penelitian pra-SI PELITA (khusus Kepala BRIDA)
router.post(
  '/archives',
  authenticate,
  authorizeRoles('KEPALA_BRIDA'),
  upload.fields([
    { name: 'finalReportFile', maxCount: 1 },
    { name: 'academicPaperFile', maxCount: 1 },
    { name: 'policyBriefFile', maxCount: 1 }
  ]),
  createArchive
);

router.delete(
  '/archives/:id',
  authenticate,
  authorizeRoles('KEPALA_BRIDA'),
  deleteArchive
);

module.exports = router;
