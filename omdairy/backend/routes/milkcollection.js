const express = require('express');
const MilkCollection = require('../models/MilkCollection');

const router = express.Router();

// 🧮 Helper function to calculate rate per liter
function calculateRate(fat, snf) {
  // Editable base values
  const baseRate = 40;        // Rate for best quality milk
  const baseFat = 4.0;        // Ideal fat level
  const baseSnf = 8.5;        // Ideal SNF level
  const decreasePerStep = 1;  // ₹1 decrease per step
  const step = 0.1;           // Each 0.1 decrease = ₹1 less

  let rate = baseRate;

  // Calculate decrease based on fat and snf difference
  if (fat < baseFat) {
    const fatDiff = Math.floor((baseFat - fat) / step);
    rate -= fatDiff * decreasePerStep;
  }

  if (snf < baseSnf) {
    const snfDiff = Math.floor((baseSnf - snf) / step);
    rate -= snfDiff * decreasePerStep;
  }

  // Prevent rate from going below a minimum threshold
  if (rate < 25) rate = 25; // Minimum ₹25 per liter

  return rate;
}

// 🧾 GET all milk collections
router.get('/', async (req, res) => {
  try {
    const collections = await MilkCollection.find();
    res.json(collections);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➕ POST new milk collection
router.post('/', async (req, res) => {
  try {
    const { date, farmer, quantity, fat, snf } = req.body;
    const parsedQuantity = parseFloat(quantity);
    const parsedFat = parseFloat(fat);
    const parsedSnf = parseFloat(snf);

    const ratePerLiter = calculateRate(parsedFat, parsedSnf);
    const totalAmount = parsedQuantity * ratePerLiter;

    const collection = new MilkCollection({
      date,
      farmer,
      quantity: parsedQuantity,
      fat: parsedFat,
      snf: parsedSnf,
      ratePerLiter,
      totalAmount,
    });

    await collection.save();
    res.json(collection);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✏️ PUT (update) milk collection
router.put('/:id', async (req, res) => {
  try {
    const { date, farmer, quantity, fat, snf } = req.body;
    const parsedQuantity = parseFloat(quantity);
    const parsedFat = parseFloat(fat);
    const parsedSnf = parseFloat(snf);

    const ratePerLiter = calculateRate(parsedFat, parsedSnf);
    const totalAmount = parsedQuantity * ratePerLiter;

    const updatedData = {
      date,
      farmer,
      quantity: parsedQuantity,
      fat: parsedFat,
      snf: parsedSnf,
      ratePerLiter,
      totalAmount,
    };

    const collection = await MilkCollection.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    res.json(collection);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🗑️ DELETE milk collection
router.delete('/:id', async (req, res) => {
  try {
    await MilkCollection.findByIdAndDelete(req.params.id);
    res.json({ message: 'Milk collection deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

