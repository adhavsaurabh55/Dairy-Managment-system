const mongoose = require('mongoose');

const milkCollectionSchema = new mongoose.Schema({
  date: { type: String, required: true },
  farmer: { type: String, required: true },
  quantity: { type: Number, required: true },
  fat: { type: Number, required: true },
  snf: { type: Number, required: true },
  ratePerLiter: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
});

module.exports = mongoose.model('MilkCollection', milkCollectionSchema);
