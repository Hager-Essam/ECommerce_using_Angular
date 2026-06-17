const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const db = require('../utils/database');
const { verifyToken, isAdmin } = require('../middleware/auth');

// Note: This is a simplified payment implementation
// In production, integrate with real payment gateways like Stripe, PayPal, etc.

// Create payment intent
router.post('/create-intent', verifyToken, async (req, res) => {
  try {
    const { amount, currency, orderId, paymentMethod } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid amount'
      });
    }

    // Create payment record
    const payment = {
      id: uuidv4(),
      userId: req.user.id,
      orderId,
      amount: parseFloat(amount),
      currency: currency || 'USD',
      paymentMethod: paymentMethod || 'card',
      status: 'pending',
      transactionId: 'TXN-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    db.insertOne('payments', payment);

    // In production, create actual payment intent with Stripe/PayPal
    // const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
    // const paymentIntent = await stripe.paymentIntents.create({...});

    res.json({
      success: true,
      message: 'Payment intent created',
      payment,
      clientSecret: 'mock_client_secret_' + payment.id // Replace with real client secret
    });

  } catch (error) {
    console.error('Create payment intent error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create payment intent'
    });
  }
});

// Confirm payment
router.post('/confirm', verifyToken, (req, res) => {
  try {
    const { paymentId, paymentMethodId } = req.body;

    if (!paymentId) {
      return res.status(400).json({
        success: false,
        error: 'Payment ID is required'
      });
    }

    const payment = db.findOne('payments', { id: paymentId });

    if (!payment) {
      return res.status(404).json({
        success: false,
        error: 'Payment not found'
      });
    }

    // Verify user owns this payment
    if (payment.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Access denied'
      });
    }

    // Update payment status
    const updatedPayment = db.updateOne('payments', { id: paymentId }, {
      status: 'completed',
      paymentMethodId,
      completedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    // Update order payment status if orderId exists
    if (payment.orderId) {
      db.updateOne('orders', { id: payment.orderId }, {
        paymentStatus: 'paid',
        status: 'processing',
        updatedAt: new Date().toISOString()
      });
    }

    res.json({
      success: true,
      message: 'Payment confirmed successfully',
      payment: updatedPayment
    });

  } catch (error) {
    console.error('Confirm payment error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to confirm payment'
    });
  }
});

// Get payment by ID
router.get('/:id', verifyToken, (req, res) => {
  try {
    const payment = db.findOne('payments', { id: req.params.id });

    if (!payment) {
      return res.status(404).json({
        success: false,
        error: 'Payment not found'
      });
    }

    // Users can only see their own payments unless they're admin
    if (payment.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Access denied'
      });
    }

    res.json({
      success: true,
      payment
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch payment'
    });
  }
});

// Get user's payments
router.get('/user/:userId', verifyToken, (req, res) => {
  try {
    // Users can only see their own payments unless they're admin
    if (req.user.id !== req.params.userId && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Access denied'
      });
    }

    const payments = db.findMany('payments', { userId: req.params.userId });

    res.json({
      success: true,
      count: payments.length,
      payments
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch payments'
    });
  }
});

// Refund payment (admin only)
router.post('/refund', verifyToken, isAdmin, (req, res) => {
  try {
    const { paymentId, reason } = req.body;

    if (!paymentId) {
      return res.status(400).json({
        success: false,
        error: 'Payment ID is required'
      });
    }

    const payment = db.findOne('payments', { id: paymentId });

    if (!payment) {
      return res.status(404).json({
        success: false,
        error: 'Payment not found'
      });
    }

    if (payment.status !== 'completed') {
      return res.status(400).json({
        success: false,
        error: 'Can only refund completed payments'
      });
    }

    // Update payment status
    const updatedPayment = db.updateOne('payments', { id: paymentId }, {
      status: 'refunded',
      refundReason: reason || 'Admin refund',
      refundedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    // Update order status
    if (payment.orderId) {
      db.updateOne('orders', { id: payment.orderId }, {
        paymentStatus: 'refunded',
        status: 'cancelled',
        updatedAt: new Date().toISOString()
      });
    }

    res.json({
      success: true,
      message: 'Payment refunded successfully',
      payment: updatedPayment
    });

  } catch (error) {
    console.error('Refund payment error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to refund payment'
    });
  }
});

module.exports = router;
