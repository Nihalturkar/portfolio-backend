const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

const COL = 'skills';

router.get('/', (req, res) => {
  try {
    const { category } = req.query;
    let skills = category ? db.find(COL, s => s.category === category) : db.find(COL);
    skills = db.sort(skills, 'order', 1);
    res.json(skills);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.get('/:id', (req, res) => {
  try {
    const skill = db.findById(COL, req.params.id);
    if (!skill) return res.status(404).json({ msg: 'Skill not found' });
    res.json(skill);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/', auth, (req, res) => {
  try {
    const { name, category, proficiency, icon, order } = req.body;
    if (!name || !category || proficiency === undefined) return res.status(400).json({ msg: 'Name, category, and proficiency are required' });
    if (proficiency < 0 || proficiency > 100) return res.status(400).json({ msg: 'Proficiency must be between 0 and 100' });

    const existing = db.findOne(COL, s => s.name.toLowerCase() === name.toLowerCase());
    if (existing) return res.status(400).json({ msg: 'Skill with this name already exists' });

    const skill = db.insertOne(COL, { name, category, proficiency, icon, order: order || 0 });
    res.json(skill);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.put('/:id', auth, (req, res) => {
  try {
    const { name, category, proficiency, icon, order } = req.body;
    const updates = {};
    if (name) updates.name = name;
    if (category) updates.category = category;
    if (proficiency !== undefined) updates.proficiency = proficiency;
    if (icon !== undefined) updates.icon = icon;
    if (order !== undefined) updates.order = order;

    const skill = db.updateById(COL, req.params.id, updates);
    if (!skill) return res.status(404).json({ msg: 'Skill not found' });
    res.json(skill);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.delete('/:id', auth, (req, res) => {
  try {
    const deleted = db.deleteById(COL, req.params.id);
    if (!deleted) return res.status(404).json({ msg: 'Skill not found' });
    res.json({ msg: 'Skill removed successfully' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
