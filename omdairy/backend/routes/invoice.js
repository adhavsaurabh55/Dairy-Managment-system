const express = require('express');
const Invoice = require('../models/Invoice');
const MilkCollection = require('../models/MilkCollection');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const invoices = await Invoice.find();
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const invoice = new Invoice(req.body);
    await invoice.save();
    res.json(invoice);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(invoice);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Invoice.findByIdAndDelete(req.params.id);
    res.json({ message: 'Invoice deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Generate weekly report for milk collection
router.post('/generate-weekly-report', async (req, res) => {
  try {
    const { weekStart } = req.body; // weekStart should be a date string, e.g., '2023-10-02' (Monday)
    if (!weekStart) {
      return res.status(400).json({ error: 'weekStart is required' });
    }

    const startDate = new Date(weekStart);
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + 6); // Sunday

    // Aggregate milk collections by farmer for the week
    const collections = await MilkCollection.find({
      date: { $gte: startDate.toISOString().split('T')[0], $lte: endDate.toISOString().split('T')[0] }
    });

    const farmerTotals = {};
    collections.forEach(collection => {
      if (!farmerTotals[collection.farmer]) {
        farmerTotals[collection.farmer] = { quantity: 0, amount: 0 };
      }
      farmerTotals[collection.farmer].quantity += collection.quantity;
      farmerTotals[collection.farmer].amount += collection.totalAmount;
    });

    // Generate invoices for each farmer
    const invoices = [];
    for (const farmer in farmerTotals) {
      const totalQuantity = farmerTotals[farmer].quantity;
      const amount = farmerTotals[farmer].amount;
      const invoice = new Invoice({
        customer: farmer,
        amount: amount.toString(),
        date: new Date().toISOString().split('T')[0],
        status: 'Generated',
        weekStart: startDate,
        totalQuantity
      });
      await invoice.save();
      invoices.push(invoice);
    }

    res.json({ message: 'Weekly report generated', invoices });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
