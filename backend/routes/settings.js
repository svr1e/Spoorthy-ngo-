const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const path = require('path');

const Settings = require('../models/Settings');

router.get('/', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings({
        upiId: 'spoorthy@upi',
        upiName: 'Spoorthy NGO',
        orgName: 'Spoorthy NGO',
        tagline: 'Empowering Lives, Building Futures',
        suggestedAmounts: [500, 1000, 2500, 5000, 10000]
      });
      await settings.save();
    }
    res.json(settings);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/', auth, async (req, res) => {
  try {
    const updates = req.body;
    let settings = await Settings.findOneAndUpdate({}, { $set: updates }, { new: true, upsert: true });
    res.json(settings);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/upload-qr', auth, (req, res, next) => {
  req.uploadFolder = 'qr';
  next();
}, upload.single('donationQR'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    
    // Support both Cloudinary (req.file.path) and local storage (req.file.filename)
    let url = req.file.path;
    if (!url.startsWith('http')) {
      url = `/uploads/qr/${req.file.filename}`;
    }
    
    let settings = await Settings.findOneAndUpdate({}, { donationQR: url, qrCodeUrl: url }, { new: true, upsert: true });
    res.json({ url, donationQR: url });
  } catch (err) { 
    console.error('Upload QR error:', err);
    res.status(500).json({ error: err.message }); 
  }
});

module.exports = router;
