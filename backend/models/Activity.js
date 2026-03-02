const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  title: String,
  category: String,
  year: String,
  description: String,
  image: String,
  date: Date
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Activity', activitySchema);
