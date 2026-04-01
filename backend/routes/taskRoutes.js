const express = require('express');
const router = express.Router();
const { getTasks, startCollection, verifyCollection } = require('../controllers/taskController');
const { isAdmin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// GET /api/tasks  -  public (frontend paginated table)
router.get('/', getTasks);

// PATCH /api/tasks/:id/start  -  admin only
router.patch('/:id/start', isAdmin, startCollection);

// PATCH /api/tasks/:id/verify  -  admin only
router.patch('/:id/verify', isAdmin, upload.single('image'), verifyCollection);

module.exports = router;
