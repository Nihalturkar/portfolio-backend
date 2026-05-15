const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  bio: {
    type: String,
    required: true,
  },
  email: String,
  phone: String,
  location: String,
  profilePic: String,
  resume: String,
  whatsapp: String,
  social: {
    linkedin: String,
    github: String,
    twitter: String,
    instagram: String,
    facebook: String,
  },
  stats: {
    yearsExperience: { type: String, default: '2+' },
    projectsCompleted: { type: String, default: '20+' },
    platforms: { type: String, default: '2' },
  },
  typedStrings: {
    type: [String],
    default: ['React Native Developer', 'React Developer', 'Mobile App Specialist', 'Frontend Engineer'],
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Profile', profileSchema);