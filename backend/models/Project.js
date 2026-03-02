const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: String,
  status: { type: String, enum: ['ongoing', 'completed', 'upcoming'], default: 'ongoing' },
  objective: String,
  budget: String,
  location: String,
  timeline: String,
  description: String,
  image: String
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Project', projectSchema);
