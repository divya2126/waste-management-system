const express = require('express');
const router = express.Router();
const { submitReport } = require('../controllers/reportController');
const { verifyToken } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// POST /api/report  -  authenticated users submit a waste complaint
router.post('/', verifyToken, upload.single('pictures'), submitReport);

module.exports = router;
