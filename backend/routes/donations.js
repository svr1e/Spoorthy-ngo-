const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');
const Donation = require('../models/Donation');
const Donor = require('../models/Donor');

router.get('/', auth, async (req, res) => {
  try {
    const items = await Donation.find().sort('-date');
    res.json(items);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const donation = new Donation({
      ...req.body,
      receiptNo: 'SPRT-' + Date.now(),
      status: 'pending'
    });
    await donation.save();

    if (!req.body.anonymous) {
      const donor = new Donor({
        name: req.body.name,
        amount: req.body.amount,
        anonymous: false,
        year: new Date().getFullYear().toString(),
        date: new Date()
      });
      await donor.save();
    }
    res.json({ success: true, receiptNo: donation.receiptNo, donationId: donation._id });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id/confirm', auth, async (req, res) => {
  try {
    const d = await Donation.findByIdAndUpdate(req.params.id, { status: 'confirmed' }, { new: true });
    if (!d) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
