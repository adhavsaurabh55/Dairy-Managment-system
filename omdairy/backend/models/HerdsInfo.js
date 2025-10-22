const mongoose = require('mongoose');

const herdsInfoSchema = new mongoose.Schema({
  name: { type: String, required: true },
  count: { type: Number, required: true },
  breed: { type: String, required: true },
  health: { type: String, required: true },
});

module.exports = mongoose.model('HerdsInfo', herdsInfoSchema);
