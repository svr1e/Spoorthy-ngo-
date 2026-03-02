const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema({
  title: String,
  date: Date,
  source: String,
  image: String,
  pdfUrl: String
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Media', mediaSchema);
