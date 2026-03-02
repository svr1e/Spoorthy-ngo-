const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  url: String,
  category: String,
  caption: String
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Gallery', gallerySchema);
