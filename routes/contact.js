const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

const COL = 'contacts';

router.post('/', (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ msg: 'Name, email, and message are required' });
    const contact = db.insertOne(COL, { name, email, subject, message, isRead: false });
    res.json({ msg: 'Message sent successfully', contact });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.get('/', auth, (req, res) => {
  try {
    let contacts = db.find(COL);
    contacts = db.sort(contacts, 'createdAt', -1);
    res.json(contacts);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.get('/:id', auth, (req, res) => {
  try {
    const contact = db.findById(COL, req.params.id);
    if (!contact) return res.status(404).json({ msg: 'Contact not found' });
    res.json(contact);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.put('/:id/read', auth, (req, res) => {
  try {
    const contact = db.updateById(COL, req.params.id, { isRead: true });
    if (!contact) return res.status(404).json({ msg: 'Contact not found' });
    res.json(contact);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.delete('/:id', auth, (req, res) => {
  try {
    const deleted = db.deleteById(COL, req.params.id);
    if (!deleted) return res.status(404).json({ msg: 'Contact not found' });
    res.json({ msg: 'Contact removed successfully' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
