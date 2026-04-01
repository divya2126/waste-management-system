const Task = require('../models/Task');
const User = require('../models/User');

const getTasks = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const tasks = await Task.find().sort({ date: -1 }).skip(skip).limit(limit);
    const totalTasks = await Task.countDocuments();
    const totalPages = Math.ceil(totalTasks / limit);

    res.json({ tasks, totalPages, totalTasks });
  } catch (error) {
    console.error('GetTasks error:', error);
    res.status(500).json({ error: 'Error fetching tasks' });
  }
};

const startCollection = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    task.status = 'in-progress';
    await task.save();
    res.json({ message: 'Collection started', task });
  } catch (error) {
    console.error('Start collection error:', error);
    res.status(500).json({ error: 'Error starting collection' });
  }
};

const verifyCollection = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    task.status = 'verified';
    task.verificationImage = req.file ? req.file.path : null;
    task.reward = 56;
    await task.save();

    // Award reward points to the admin who verified
    const user = await User.findById(req.user._id);
    if (user) {
      user.points += task.reward;
      user.transactions.push({
        type: 'earned',
        description: 'Points earned for verifying collection',
        points: task.reward,
        date: new Date()
      });
      await user.save();
    }

    res.json({ message: 'Task verified successfully', points: user ? user.points : 0 });
  } catch (error) {
    console.error('Verify collection error:', error);
    res.status(500).json({ error: 'Error verifying collection' });
  }
};

module.exports = { getTasks, startCollection, verifyCollection };
