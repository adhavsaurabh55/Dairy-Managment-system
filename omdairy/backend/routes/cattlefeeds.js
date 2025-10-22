const express = require('express');
const CattleFeeds = require('../models/CattleFeeds');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const feeds = await CattleFeeds.find();
    res.json(feeds);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const feed = new CattleFeeds(req.body);
    await feed.save();
    res.json(feed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const feed = await CattleFeeds.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(feed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await CattleFeeds.findByIdAndDelete(req.params.id);
    res.json({ message: 'Cattle feed deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
