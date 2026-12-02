const express = require('express');
const router = express.Router();
const connectToDatabase = require('../models/db');

router.get('/', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('gifts');
    const query = {};

    if (req.query.category && req.query.category.trim() !== '') {
      query.category = req.query.category;
    }

    const gifts = await collection.find(query).toArray();
    res.status(200).json(gifts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to search gifts' });
  }
});

module.exports = router;
