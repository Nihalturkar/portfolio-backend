const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  longDescription: String,
  technologies: [{
    type: String,
  }],
  image: String,
  liveUrl: String,
  githubUrl: String,
  category: {
    type: String,
    enum: ['android', 'react', 'web', 'mobile', 'other'],
    default: 'web',
  },
  featured: {
    type: Boolean,
    default: false,
  },
  order: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Project', projectSchema);