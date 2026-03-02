const mongoose = require('mongoose');

const statsSchema = new mongoose.Schema({
  projects: { type: String, default: '0' },
  volunteers: { type: String, default: '0' },
  fundsRaised: { type: String, default: '0' },
  beneficiaries: { type: String, default: '0' }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Stats', statsSchema);
