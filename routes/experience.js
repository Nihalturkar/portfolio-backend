const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

const COL = 'experiences';

router.get('/', (req, res) => {
  try {
    let exps = db.find(COL);
    exps = db.sort(exps, 'order', 1);
    res.json(exps);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.get('/:id', (req, res) => {
  try {
    const exp = db.findById(COL, req.params.id);
    if (!exp) return res.status(404).json({ msg: 'Experience not found' });
    res.json(exp);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/', auth, (req, res) => {
  try {
    const { company, position, description, responsibilities, startDate, endDate, current, location, order } = req.body;
    if (!company || !position || !startDate) return res.status(400).json({ msg: 'Company, position, and start date are required' });
    const exp = db.insertOne(COL, { company, position, description, responsibilities, startDate, endDate, current: current || false, location, order: order || 0 });
    res.json(exp);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.put('/:id', auth, (req, res) => {
  try {
    const exp = db.updateById(COL, req.params.id, req.body);
    if (!exp) return res.status(404).json({ msg: 'Experience not found' });
    res.json(exp);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.delete('/:id', auth, (req, res) => {
  try {
    const deleted = db.deleteById(COL, req.params.id);
    if (!deleted) return res.status(404).json({ msg: 'Experience not found' });
    res.json({ msg: 'Experience removed successfully' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
