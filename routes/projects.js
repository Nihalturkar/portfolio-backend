const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

const COL = 'projects';

router.get('/', (req, res) => {
  try {
    let projects = db.find(COL);
    projects = db.sort(projects, 'order', 1);
    res.json(projects);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.get('/:id', (req, res) => {
  try {
    const project = db.findById(COL, req.params.id);
    if (!project) return res.status(404).json({ msg: 'Project not found' });
    res.json(project);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/', auth, (req, res) => {
  try {
    const { title, description, longDescription, technologies, image, liveUrl, githubUrl, category, featured, order } = req.body;
    if (!title || !description) return res.status(400).json({ msg: 'Title and description are required' });
    const project = db.insertOne(COL, { title, description, longDescription, technologies, image, liveUrl, githubUrl, category: category || 'web', featured: featured || false, order: order || 0 });
    res.json(project);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.put('/:id', auth, (req, res) => {
  try {
    const project = db.updateById(COL, req.params.id, req.body);
    if (!project) return res.status(404).json({ msg: 'Project not found' });
    res.json(project);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.delete('/:id', auth, (req, res) => {
  try {
    const deleted = db.deleteById(COL, req.params.id);
    if (!deleted) return res.status(404).json({ msg: 'Project not found' });
    res.json({ msg: 'Project removed successfully' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
