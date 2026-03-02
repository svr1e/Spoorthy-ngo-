const router = require('express').Router();
const path = require('path');
const fs = require('fs');
const auth = require('../middleware/auth');
const { uploadImage } = require('../middleware/upload');
const store = require('../models/store');
const { v4: uuid } = require('uuid');

const slides = store('slides');

// Initialize with sample slides if empty
if (!slides.read().length) {
  slides.write([
    { id: uuid(), title: 'Empowering Communities', subtitle: 'Together we build a better tomorrow', image: null, order: 0, active: true },
    { id: uuid(), title: 'Education for All', subtitle: 'Lighting the path to knowledge', image: null, order: 1, active: true },
    { id: uuid(), title: 'Health & Wellness', subtitle: 'Nurturing lives across communities', image: null, order: 2, active: true },
  ]);
}

router.get('/', (req, res) => {
  const data = slides.read().filter(s => s.active).sort((a, b) => a.order - b.order);
  res.json(data);
});

router.get('/all', auth, (req, res) => {
  res.json(slides.read().sort((a, b) => a.order - b.order));
});

router.post('/', auth, uploadImage('slides').single('image'), (req, res) => {
  const { title, subtitle, order } = req.body;
  const newSlide = {
    id: uuid(),
    title, subtitle,
    image: req.file ? `/uploads/slides/${req.file.filename}` : null,
    order: parseInt(order) || 0,
    active: true,
    createdAt: new Date()
  };
  const data = slides.read();
  data.push(newSlide);
  slides.write(data);
  res.status(201).json(newSlide);
});

router.put('/:id', auth, uploadImage('slides').single('image'), (req, res) => {
  const data = slides.read();
  const idx = data.findIndex(s => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Slide not found' });
  const { title, subtitle, order, active } = req.body;
  if (req.file && data[idx].image) {
    const old = path.join(__dirname, '..', data[idx].image);
    if (fs.existsSync(old)) fs.unlinkSync(old);
  }
  data[idx] = {
    ...data[idx],
    title: title || data[idx].title,
    subtitle: subtitle || data[idx].subtitle,
    order: order !== undefined ? parseInt(order) : data[idx].order,
    active: active !== undefined ? active === 'true' : data[idx].active,
    image: req.file ? `/uploads/slides/${req.file.filename}` : data[idx].image,
    updatedAt: new Date()
  };
  slides.write(data);
  res.json(data[idx]);
});

router.delete('/:id', auth, (req, res) => {
  let data = slides.read();
  const slide = data.find(s => s.id === req.params.id);
  if (!slide) return res.status(404).json({ error: 'Slide not found' });
  if (slide.image) {
    const file = path.join(__dirname, '..', slide.image);
    if (fs.existsSync(file)) fs.unlinkSync(file);
  }
  data = data.filter(s => s.id !== req.params.id);
  slides.write(data);
  res.json({ message: 'Slide deleted' });
});

module.exports = router;
