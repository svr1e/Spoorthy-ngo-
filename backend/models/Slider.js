const mongoose = require('mongoose');

const sliderSchema = new mongoose.Schema({
  title: String,
  subtitle: String,
  caption: String,
  url: String,
  image: String,
  active: { type: Boolean, default: true },
  order: { type: Number, default: 0 }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Slider', sliderSchema);
