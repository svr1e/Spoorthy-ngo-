const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

const Stats = require('../models/Stats');

router.get('/', async (req, res) => {
  try {
    let stats = await Stats.findOne();
    if (!stats) {
      stats = new Stats({
        projects: '25',
        volunteers: '150',
        fundsRaised: '₹25L+',
        beneficiaries: '5000+'
      });
      await stats.save();
    }
    res.json(stats);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/', auth, async (req, res) => {
  try {
    let stats = await Stats.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    res.json(stats);
  } catch (err) { res.status(500).json({ error: err.message }); }
});
module.exports = router;
