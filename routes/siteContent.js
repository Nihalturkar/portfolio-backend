const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

const COL = 'sitecontents';

router.get('/', (req, res) => {
  try {
    const content = db.findOne(COL);
    if (!content) return res.json({});
    res.json(content);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.put('/', auth, (req, res) => {
  try {
    const content = db.upsert(COL, () => true, req.body);
    res.json(content);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
