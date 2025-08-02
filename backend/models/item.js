const express = require('express');
const router = express.Router();

// Assuming you have a model for 'items' (e.g., users, posts, etc.)
// Replace `Item` with your actual model name
const Item = require('../models/item');  // Adjust the path if needed

router.get('/items', async (req, res) => {
  const { page = 1, limit = 5, search = '' } = req.query;

  // Pagination calculation
  const skip = (page - 1) * limit;
  
  try {
    const totalItems = await Item.countDocuments({
      name: { $regex: search, $options: 'i' },
    });

    const items = await Item.find({
      name: { $regex: search, $options: 'i' },
    })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      items,
      totalItems,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching items' });
  }
});

module.exports = router;
