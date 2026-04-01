const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  name: String,
  mobile: String,
  email: String,
  category: String,
  location: String,
  picture: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', reportSchema);
