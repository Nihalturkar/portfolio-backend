const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['frontend', 'backend', 'mobile', 'database', 'tools', 'other'],
  },
  proficiency: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  icon: String,
  order: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Skill', skillSchema);