const express = require('express');
const router = express.Router();
const connectToDatabase = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('gifts');
    const query = {};

    if (req.query.category && req.query.category.trim() !== '') {
      query.category = req.query.category;
    }

    const gifts = await collection.find(query).toArray();
    res.json(gifts);
  } catch (e) {
    next(e);
  }
});

module.exports = router;
