const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

const COL = 'educations';

router.get('/', (req, res) => {
  try {
    let edus = db.find(COL);
    edus = db.sort(edus, 'order', 1);
    res.json(edus);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.get('/:id', (req, res) => {
  try {
    const edu = db.findById(COL, req.params.id);
    if (!edu) return res.status(404).json({ msg: 'Education not found' });
    res.json(edu);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/', auth, (req, res) => {
  try {
    const { institution, degree, field, startDate, endDate, current, gpa, description, order } = req.body;
    if (!institution || !degree || !field || !startDate) return res.status(400).json({ msg: 'Institution, degree, field, and start date are required' });
    const edu = db.insertOne(COL, { institution, degree, field, startDate, endDate, current: current || false, gpa, description, order: order || 0 });
    res.json(edu);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.put('/:id', auth, (req, res) => {
  try {
    const edu = db.updateById(COL, req.params.id, req.body);
    if (!edu) return res.status(404).json({ msg: 'Education not found' });
    res.json(edu);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.delete('/:id', auth, (req, res) => {
  try {
    const deleted = db.deleteById(COL, req.params.id);
    if (!deleted) return res.status(404).json({ msg: 'Education not found' });
    res.json({ msg: 'Education removed successfully' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
