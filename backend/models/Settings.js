const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  upiId: String,
  upiName: String,
  qrCodeUrl: String,
  razorpayKeyId: String,
  orgName: String,
  tagline: String,
  phone: String,
  email: String,
  address: String,
  regNumber: String,
  panNumber: String,
  fcraNumber: String,
  sec80GNumber: String,
  suggestedAmounts: [Number]
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Settings', settingsSchema);
