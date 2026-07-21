const express = require('express');
const router = express.Router();
const { getAll, getById } = require('../models/messierObject');

router.get('/', (req, res) => {
  try {
    const { search, type } = req.query;
    const data = getAll(req.app.locals.db, { search, type });
    res.json({ data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch objects' });
  }
});

router.get('/:id', (req, res) => {
  try {
    const obj = getById(req.app.locals.db, req.params.id.toUpperCase());
    if (!obj) return res.status(404).json({ error: 'Object not found' });
    res.json({ data: obj });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch object' });
  }
});

module.exports = router;
