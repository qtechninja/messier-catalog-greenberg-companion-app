const express = require('express');
const router = express.Router();
const { getTypes } = require('../models/messierObject');

router.get('/', (req, res) => {
  try {
    const data = getTypes(req.app.locals.db);
    res.json({ data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch types' });
  }
});

module.exports = router;
