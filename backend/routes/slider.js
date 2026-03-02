const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const { v4: uuidv4 } = require('uuid');
const Slider = require('../models/Slider');

router.get('/', async (req, res) => {
  try {
    const slides = await Slider.find().sort('order');
    res.json(slides);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', auth, (req, res, next) => {
  req.uploadFolder = 'slider';
  next();
}, upload.single('image'), async (req, res) => {
  const { title, subtitle, caption, order, active } = req.body;
  try {
    const count = await Slider.countDocuments();
    
    let imageUrl = req.file ? req.file.path : null;
    if (imageUrl && !imageUrl.startsWith('http')) {
      imageUrl = `/uploads/slider/${req.file.filename}`;
    }

    const item = new Slider({
      title: title || caption || '',
      subtitle: subtitle || '',
      caption: caption || title || '',
      order: parseInt(order) || count,
      active: active !== 'false',
      image: imageUrl,
      url: imageUrl,
    });
    await item.save();
    res.json(item);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', auth, (req, res, next) => {
  req.uploadFolder = 'slider';
  next();
}, upload.single('image'), async (req, res) => {
  try {
    const updates = { ...req.body };
    if (req.file) {
      let imageUrl = req.file.path;
      if (!imageUrl.startsWith('http')) {
        imageUrl = `/uploads/slider/${req.file.filename}`;
      }
      updates.image = imageUrl;
      updates.url = imageUrl;
    }
    if (updates.active !== undefined) updates.active = updates.active !== 'false' && updates.active !== false;
    
    const slide = await Slider.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!slide) return res.status(404).json({ error: 'Not found' });
    res.json(slide);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const mongoose = require('mongoose');
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    await Slider.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
