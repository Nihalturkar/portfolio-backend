const mongoose = require('mongoose');

const siteContentSchema = new mongoose.Schema({
  navbar: {
    logo: { type: String, default: 'NT' },
    ctaText: { type: String, default: "Let's Talk" },
    ctaEmail: { type: String, default: '' },
    mobileFooterText: { type: String, default: "Let's create something amazing together" },
  },
  about: {
    sectionTitle: { type: [String], default: ['Crafting', 'Digital', 'Experiences'] },
    features: [{
      title: String,
      description: String,
      icon: { type: String, default: 'code' },
    }],
  },
  skills: {
    sectionTitle: { type: [String], default: ['Technologies I', 'Work With'] },
    stats: [{
      number: String,
      label: String,
    }],
  },
  experience: {
    sectionTitle: { type: [String], default: ['My Journey', 'So Far'] },
    stats: [{
      number: String,
      label: String,
    }],
  },
  contact: {
    sectionTitle: { type: [String], default: ["Let's Work", 'Together'] },
    introHeading: { type: String, default: 'Get in Touch' },
    introText: { type: String, default: "I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!" },
    ctaHeading: { type: String, default: 'Have a project in mind?' },
    ctaText: { type: String, default: "Let's discuss how we can work together to bring your ideas to life." },
    socialHeading: { type: String, default: 'Follow Me' },
  },
  footer: {
    tagline: { type: String, default: 'Creating digital experiences that inspire and engage.' },
    madeWithText: { type: String, default: 'Made with ❤ and lots of coffee' },
    copyright: { type: String, default: 'All rights reserved' },
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('SiteContent', siteContentSchema);
