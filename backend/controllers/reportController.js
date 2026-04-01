const Report = require('../models/Report');
const Task = require('../models/Task');
const User = require('../models/User');

const submitReport = async (req, res) => {
  try {
    const report = new Report({
      name: req.body.name || req.user.email.split('@')[0],
      mobile: req.body.mobile || '',
      email: req.user.email,
      category: req.body.category,
      location: req.body.location,
      picture: req.file ? req.file.path : null
    });
    await report.save();

    // Auto-create a collection task for this report
    const task = new Task({
      address: req.body.location,
      type: req.body.category,
      quantity: 100,
      date: new Date()
    });
    await task.save();

    // Award 10 points to the reporting user
    const user = await User.findById(req.user._id);
    if (user) {
      user.points += 10;
      user.transactions.push({
        type: 'earned',
        description: 'Points earned for reporting waste',
        points: 10,
        date: new Date()
      });
      await user.save();
    }

    res.status(201).json({ message: 'Report submitted successfully', points: user ? user.points : 0 });
  } catch (error) {
    console.error('Submit report error:', error);
    res.status(500).json({ error: 'Error submitting report' });
  }
};

module.exports = { submitReport };
