const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { v4: uuidv4 } = require('uuid');
const db = require('../utils/database');
const { verifyToken, isSellerOrAdmin } = require('../middleware/auth');

// ==================== GET ALL PRODUCTS ====================
router.get('/', (req, res) => {
  try {
    const {  category, minPrice, maxPrice, search, sort, sellerId } = req.query;
    let products = db.getCollection('products');

    // Filter by category
    if (category && category !== 'all') {
      products = products.filter(p => p.category === category);
    }

    // Filter by seller
    if (sellerId) {
      products = products.filter(p => p.sellerId === sellerId);
    }

    // Filter by price range
    if (minPrice) {
      products = products.filter(p => p.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
      products = products.filter(p => p.price <= parseFloat(maxPrice));
    }

    // Search by title or description
    if (search) {
      const searchLower = search.toLowerCase();
      products = products.filter(p =>
        p.title.toLowerCase().includes(searchLower) ||
        (p.description && p.description.toLowerCase().includes(searchLower))
      );
    }

    // Sort products
    if (sort) {
      switch (sort) {
        case 'price-asc':
          products.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          products.sort((a, b) => b.price - a.price);
          break;
        case 'name-asc':
          products.sort((a, b) => a.title.localeCompare(b.title));
          break;
        case 'name-desc':
          products.sort((a, b) => b.title.localeCompare(a.title));
          break;
        case 'newest':
          products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          break;
      }
    }

    res.json({
      success: true,
      count: products.length,
      products
    });

  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch products'
    });
  }
});

// ==================== GET PRODUCT BY ID ====================
router.get('/:id', (req, res) => {
  try {
    const product = db.findOne('products', { id: req.params.id });

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    res.json({
      success: true,
      product
    });

  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch product'
    });
  }
});

// ==================== GET PRODUCTS BY CATEGORY ====================
router.get('/category/:category', (req, res) => {
  try {
    const products = db.findMany('products', { category: req.params.category });

    res.json({
      success: true,
      count: products.length,
      products
    });

  } catch (error) {
    console.error('Get products by category error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch products'
    });
  }
});

// ==================== SEARCH PRODUCTS ====================
router.get('/search/query', (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        error: 'Search query is required'
      });
    }

    const allProducts = db.getCollection('products');
    const searchLower = q.toLowerCase();

    const products = allProducts.filter(p =>
      p.title.toLowerCase().includes(searchLower) ||
      (p.description && p.description.toLowerCase().includes(searchLower)) ||
      (p.category && p.category.toLowerCase().includes(searchLower))
    );

    res.json({
      success: true,
      count: products.length,
      products
    });

  } catch (error) {
    console.error('Search products error:', error);
    res.status(500).json({
      success: false,
      error: 'Search failed'
    });
  }
});

// ==================== CREATE PRODUCT ====================
router.post('/', verifyToken, isSellerOrAdmin,
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
    body('category').notEmpty().withMessage('Category is required')
  ],
  (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      const { title, description, price, stock, category, thumbnail, images } = req.body;

      const newProduct = {
        id: uuidv4(),
        title,
        description: description || '',
        price: parseFloat(price),
        stock: parseInt(stock),
        category,
        thumbnail: thumbnail || 'https://via.placeholder.com/400',
        images: images || [],
        sellerId: req.user.id,
        sellerName: req.user.fullName || 'Unknown Seller',
        quantity: 0,
        rating: 0,
        reviewCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      };

      db.insertOne('products', newProduct);

      res.status(201).json({
        success: true,
        message: 'Product created successfully',
        product: newProduct
      });

    } catch (error) {
      console.error('Create product error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to create product'
      });
    }
  }
);

// ==================== UPDATE PRODUCT ====================
router.put('/:id', verifyToken, isSellerOrAdmin, (req, res) => {
  try {
    const product = db.findOne('products', { id: req.params.id });

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    // Check if user is the seller or admin
    if (product.sellerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'You can only update your own products'
      });
    }

    const { title, description, price, stock, category, thumbnail, images, isActive } = req.body;

    const updates = {
      ...(title && { title }),
      ...(description !== undefined && { description }),
      ...(price !== undefined && { price: parseFloat(price) }),
      ...(stock !== undefined && { stock: parseInt(stock) }),
      ...(category && { category }),
      ...(thumbnail && { thumbnail }),
      ...(images && { images }),
      ...(isActive !== undefined && { isActive }),
      updatedAt: new Date().toISOString()
    };

    const updatedProduct = db.updateOne('products', { id: req.params.id }, updates);

    res.json({
      success: true,
      message: 'Product updated successfully',
      product: updatedProduct
    });

  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update product'
    });
  }
});

// ==================== DELETE PRODUCT ====================
router.delete('/:id', verifyToken, isSellerOrAdmin, (req, res) => {
  try {
    const product = db.findOne('products', { id: req.params.id });

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    // Check if user is the seller or admin
    if (product.sellerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'You can only delete your own products'
      });
    }

    db.deleteOne('products', { id: req.params.id });

    // Also remove from favorites
    db.deleteMany('favorites', { productId: req.params.id });

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });

  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete product'
    });
  }
});

// ==================== UPDATE STOCK ====================
router.patch('/:id/stock', verifyToken, isSellerOrAdmin, (req, res) => {
  try {
    const { stock } = req.body;

    if (stock === undefined || stock < 0) {
      return res.status(400).json({
        success: false,
        error: 'Valid stock quantity is required'
      });
    }

    const product = db.findOne('products', { id: req.params.id });

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    // Check if user is the seller or admin
    if (product.sellerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'You can only update your own products'
      });
    }

    const updatedProduct = db.updateOne('products', { id: req.params.id }, {
      stock: parseInt(stock),
      updatedAt: new Date().toISOString()
    });

    res.json({
      success: true,
      message: 'Stock updated successfully',
      product: updatedProduct
    });

  } catch (error) {
    console.error('Update stock error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update stock'
    });
  }
});

module.exports = router;
