const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  customer: { type: String, required: true },
  amount: { type: String, required: true },
  date: { type: String, required: true },
  status: { type: String, required: true },
  weekStart: { type: Date }, // Start date of the week for weekly reports
  totalQuantity: { type: Number }, // Total quantity for weekly reports
});

module.exports = mongoose.model('Invoice', invoiceSchema);
