const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
  product: String,
  quantity: Number,
  total: String,
  date: String,
});

module.exports = mongoose.model('Sale', saleSchema);
