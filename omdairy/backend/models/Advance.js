const mongoose = require('mongoose');

const advanceSchema = new mongoose.Schema({
  farmer: { type: String, required: true },
  amount: { type: String, required: true },
  date: { type: String, required: true },
  status: { type: String, required: true },
});

module.exports = mongoose.model('Advance', advanceSchema);
