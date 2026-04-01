const express = require('express');
const router = express.Router();
const { getMe, redeemPoints, getLeaderboard } = require('../controllers/userController');
const { verifyToken } = require('../middleware/authMiddleware');

// GET /api/user  -  get logged-in user profile
router.get('/', verifyToken, getMe);

// PATCH /api/user/redeem  -  redeem all points
router.patch('/redeem', verifyToken, redeemPoints);

// GET /api/leaderboard  -  public leaderboard
router.get('/leaderboard', getLeaderboard);

module.exports = router;
