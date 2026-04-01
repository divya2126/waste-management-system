const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  address: String,
  type: String,
  quantity: Number,
  date: { type: Date, default: Date.now },
  status: { type: String, enum: ['pending', 'in-progress', 'verified'], default: 'pending' },
  verificationImage: String,
  reward: { type: Number, default: 0 }
});

module.exports = mongoose.model('Task', taskSchema);
