const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

const COL = 'profiles';

// GET - public
router.get('/', (req, res) => {
  try {
    const profile = db.findOne(COL);
    if (!profile) return res.status(404).json({ msg: 'Profile not found' });
    res.json(profile);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// POST - create or update
router.post('/', auth, (req, res) => {
  try {
    const { name, title, bio, email, phone, location, profilePic, resume, social, whatsapp, stats, typedStrings } = req.body;
    if (!name || !title || !bio) return res.status(400).json({ msg: 'Name, title, and bio are required' });

    const data = { name, title, bio, email, phone, location, profilePic, resume, social, whatsapp, stats, typedStrings };
    const profile = db.upsert(COL, () => true, data);
    res.json(profile);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// PUT - update
router.put('/', auth, (req, res) => {
  try {
    const { name, title, bio, email, phone, location, profilePic, resume, social, whatsapp, stats, typedStrings } = req.body;
    const updates = {};
    if (name) updates.name = name;
    if (title) updates.title = title;
    if (bio) updates.bio = bio;
    if (email !== undefined) updates.email = email;
    if (phone !== undefined) updates.phone = phone;
    if (location !== undefined) updates.location = location;
    if (profilePic !== undefined) updates.profilePic = profilePic;
    if (resume !== undefined) updates.resume = resume;
    if (social) updates.social = social;
    if (whatsapp !== undefined) updates.whatsapp = whatsapp;
    if (stats) updates.stats = stats;
    if (typedStrings) updates.typedStrings = typedStrings;

    const profile = db.updateOne(COL, () => true, updates);
    if (!profile) return res.status(404).json({ msg: 'Profile not found' });
    res.json(profile);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
