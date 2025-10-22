const express = require('express');
const HerdsInfo = require('../models/HerdsInfo');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const herds = await HerdsInfo.find();
    res.json(herds);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const herd = new HerdsInfo(req.body);
    await herd.save();
    res.json(herd);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const herd = await HerdsInfo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(herd);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await HerdsInfo.findByIdAndDelete(req.params.id);
    res.json({ message: 'Herd info deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
