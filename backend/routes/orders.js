const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { v4: uuidv4 } = require('uuid');
const db = require('../utils/database');
const { verifyToken, isAdmin, isSellerOrAdmin } = require('../middleware/auth');

// Get all orders (admin only)
router.get('/', verifyToken, isAdmin, (req, res) => {
  try {
    const orders = db.getCollection('orders');
    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch orders' });
  }
});

// Get user's orders
router.get('/user/:userId', verifyToken, (req, res) => {
  try {
    // Users can only see their own orders unless they're admin
    if (req.user.id !== req.params.userId && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, error: 'Access denied' });
    }

    const orders = db.findMany('orders', { userId: req.params.userId });
    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch orders' });
  }
});

// Get order by ID
router.get('/:id', verifyToken, (req, res) => {
  try {
    const order = db.findOne('orders', { id: req.params.id });

    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    // Users can only see their own orders unless they're admin
    if (order.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, error: 'Access denied' });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch order' });
  }
});

// Create order
router.post('/', verifyToken,
  [
    body('items').isArray({ min: 1 }).withMessage('Order must contain at least one item'),
    body('totalAmount').isFloat({ min: 0 }).withMessage('Total amount must be positive'),
    body('shippingAddress').notEmpty().withMessage('Shipping address is required')
  ],
  (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const { items, totalAmount, shippingAddress, paymentMethod, notes } = req.body;

      // Validate stock availability and update
      for (const item of items) {
        const product = db.findOne('products', { id: item.productId });
        
        if (!product) {
          return res.status(404).json({
            success: false,
            error: `Product ${item.productId} not found`
          });
        }

        if (product.stock < item.quantity) {
          return res.status(400).json({
            success: false,
            error: `Insufficient stock for ${product.title}. Available: ${product.stock}`
          });
        }

        // Update stock
        db.updateOne('products', { id: item.productId }, {
          stock: product.stock - item.quantity,
          updatedAt: new Date().toISOString()
        });
      }

      const newOrder = {
        id: uuidv4(),
        orderNumber: 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
        userId: req.user.id,
        items,
        totalAmount: parseFloat(totalAmount),
        shippingAddress,
        paymentMethod: paymentMethod || 'cod',
        paymentStatus: 'pending',
        status: 'pending',
        notes: notes || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      db.insertOne('orders', newOrder);

      res.status(201).json({
        success: true,
        message: 'Order created successfully',
        order: newOrder
      });

    } catch (error) {
      console.error('Create order error:', error);
      res.status(500).json({ success: false, error: 'Failed to create order' });
    }
  }
);

// Update order status (admin/seller)
router.patch('/:id/status', verifyToken, isSellerOrAdmin, (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid status' });
    }

    const order = db.findOne('orders', { id: req.params.id });
    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    const updatedOrder = db.updateOne('orders', { id: req.params.id }, {
      status,
      updatedAt: new Date().toISOString()
    });

    res.json({
      success: true,
      message: 'Order status updated successfully',
      order: updatedOrder
    });

  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update order status' });
  }
});

// Cancel order
router.patch('/:id/cancel', verifyToken, (req, res) => {
  try {
    const order = db.findOne('orders', { id: req.params.id });

    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    // Users can only cancel their own orders
    if (order.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, error: 'Access denied' });
    }

    // Can't cancel if already shipped or delivered
    if (['shipped', 'delivered'].includes(order.status)) {
      return res.status(400).json({
        success: false,
        error: 'Cannot cancel order that has been shipped or delivered'
      });
    }

    // Restore stock
    for (const item of order.items) {
      const product = db.findOne('products', { id: item.productId });
      if (product) {
        db.updateOne('products', { id: item.productId }, {
          stock: product.stock + item.quantity,
          updatedAt: new Date().toISOString()
        });
      }
    }

    const updatedOrder = db.updateOne('orders', { id: req.params.id }, {
      status: 'cancelled',
      updatedAt: new Date().toISOString()
    });

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      order: updatedOrder
    });

  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to cancel order' });
  }
});

module.exports = router;
