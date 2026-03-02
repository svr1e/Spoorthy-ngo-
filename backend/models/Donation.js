const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  amount: Number,
  method: String,
  anonymous: { type: Boolean, default: false },
  receiptNo: String,
  status: { type: String, enum: ['pending', 'confirmed', 'failed'], default: 'pending' },
  transactionId: String,
  message: String,
  date: { type: Date, default: Date.now }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Donation', donationSchema);
