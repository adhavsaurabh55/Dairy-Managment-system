const express = require('express');
const Advance = require('../models/Advance');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const advances = await Advance.find();
    res.json(advances);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const advance = new Advance(req.body);
    await advance.save();
    res.json(advance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const advance = await Advance.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(advance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Advance.findByIdAndDelete(req.params.id);
    res.json({ message: 'Advance deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
