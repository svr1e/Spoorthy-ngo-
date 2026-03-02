const mongoose = require('mongoose');

const committeeSchema = new mongoose.Schema({
  name: String,
  designation: String,
  bio: String,
  email: String,
  image: String,
  order: { type: Number, default: 0 }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Committee', committeeSchema);
