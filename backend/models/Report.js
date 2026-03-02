const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  title: String,
  year: String,
  type: String,
  fileUrl: String,
  uploadedAt: { type: Date, default: Date.now }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Report', reportSchema);
