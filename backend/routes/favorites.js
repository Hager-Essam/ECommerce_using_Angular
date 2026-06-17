const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const db = require('../utils/database');
const { verifyToken } = require('../middleware/auth');

// Get user's favorites
router.get('/user/:userId', verifyToken, (req, res) => {
  try {
    // Users can only see their own favorites unless they're admin
    if (req.user.id !== req.params.userId && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, error: 'Access denied' });
    }

    const favorites = db.findMany('favorites', { userId: req.params.userId });
    
    // Populate with product details
    const favoritesWithProducts = favorites.map(fav => {
      const product = db.findOne('products', { id: fav.productId });
      return {
        ...fav,
        product
      };
    }).filter(fav => fav.product !== null); // Filter out favorites with deleted products

    res.json({
      success: true,
      count: favoritesWithProducts.length,
      favorites: favoritesWithProducts
    });

  } catch (error) {
    console.error('Get favorites error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch favorites' });
  }
});

// Add to favorites
router.post('/', verifyToken, (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, error: 'Product ID is required' });
    }

    // Check if product exists
    const product = db.findOne('products', { id: productId });
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    // Check if already in favorites
    const existing = db.findOne('favorites', {
      userId: req.user.id,
      productId
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        error: 'Product is already in favorites'
      });
    }

    const newFavorite = {
      id: uuidv4(),
      userId: req.user.id,
      productId,
      createdAt: new Date().toISOString()
    };

    db.insertOne('favorites', newFavorite);

    res.status(201).json({
      success: true,
      message: 'Added to favorites',
      favorite: newFavorite
    });

  } catch (error) {
    console.error('Add favorite error:', error);
    res.status(500).json({ success: false, error: 'Failed to add to favorites' });
  }
});

// Remove from favorites
router.delete('/:id', verifyToken, (req, res) => {
  try {
    const favorite = db.findOne('favorites', { id: req.params.id });

    if (!favorite) {
      return res.status(404).json({ success: false, error: 'Favorite not found' });
    }

    // Users can only remove their own favorites
    if (favorite.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, error: 'Access denied' });
    }

    db.deleteOne('favorites', { id: req.params.id });

    res.json({
      success: true,
      message: 'Removed from favorites'
    });

  } catch (error) {
    console.error('Remove favorite error:', error);
    res.status(500).json({ success: false, error: 'Failed to remove from favorites' });
  }
});

// Remove by product ID
router.delete('/product/:productId', verifyToken, (req, res) => {
  try {
    const favorite = db.findOne('favorites', {
      userId: req.user.id,
      productId: req.params.productId
    });

    if (!favorite) {
      return res.status(404).json({ success: false, error: 'Favorite not found' });
    }

    db.deleteOne('favorites', { id: favorite.id });

    res.json({
      success: true,
      message: 'Removed from favorites'
    });

  } catch (error) {
    console.error('Remove favorite error:', error);
    res.status(500).json({ success: false, error: 'Failed to remove from favorites' });
  }
});

module.exports = router;
