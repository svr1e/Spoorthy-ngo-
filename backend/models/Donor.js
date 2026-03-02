const mongoose = require('mongoose');

const donorSchema = new mongoose.Schema({
  name: String,
  amount: Number,
  anonymous: { type: Boolean, default: false },
  year: String,
  date: { type: Date, default: Date.now },
  transactionId: String,
  message: String
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Donor', donorSchema);
