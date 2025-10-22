const mongoose = require('mongoose');

const cattleFeedsSchema = new mongoose.Schema({
  type: { type: String, required: true },
  quantity: { type: Number, required: true },
  supplier: { type: String, required: true },
  date: { type: String, required: true },
});

module.exports = mongoose.model('CattleFeeds', cattleFeedsSchema);
