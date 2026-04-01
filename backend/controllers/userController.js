const User = require('../models/User');

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json({
      email: user.email,
      role: user.role,
      points: user.points,
      transactions: user.transactions.sort((a, b) => b.date - a.date).slice(0, 5)
    });
  } catch (error) {
    console.error('GetMe error:', error);
    res.status(500).json({ error: 'Error fetching user data' });
  }
};

const redeemPoints = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user || user.points <= 0)
      return res.status(400).json({ error: 'No points to redeem' });

    const pointsToRedeem = user.points;
    user.points = 0;
    user.transactions.push({
      type: 'redeemed',
      description: 'Redeemed all points',
      points: pointsToRedeem,
      date: new Date()
    });
    await user.save();

    res.json({ message: 'Points redeemed successfully', pointsRedeemed: pointsToRedeem });
  } catch (error) {
    console.error('Redeem error:', error);
    res.status(500).json({ error: 'Error redeeming points' });
  }
};

const getLeaderboard = async (req, res) => {
  try {
    const users = await User.find()
      .sort({ points: -1 })
      .limit(10)
      .select('email points');
    res.json(users);
  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({ error: 'Error fetching leaderboard' });
  }
};

module.exports = { getMe, redeemPoints, getLeaderboard };
