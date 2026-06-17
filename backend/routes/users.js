const express = require('express');
const router = express.Router();
const db = require('../utils/database');
const { verifyToken, isAdmin, isOwnerOrAdmin } = require('../middleware/auth');

// Get all users (admin only)
router.get('/', verifyToken, isAdmin, (req, res) => {
  try {
    const users = db.getCollection('users').map(({ password, ...user }) => user);
    
    res.json({
      success: true,
      count: users.length,
      users
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch users' });
  }
});

// Get user by ID
router.get('/:id', verifyToken, isOwnerOrAdmin, (req, res) => {
  try {
    const user = db.findOne('users', { id: req.params.id });
    
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    const { password, ...userWithoutPassword } = user;
    res.json({ success: true, user: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch user' });
  }
});

// Update user
router.put('/:id', verifyToken, isOwnerOrAdmin, (req, res) => {
  try {
    const { fullName, phone, address } = req.body;
    
    const updates = {
      ...(fullName && { fullName }),
      ...(phone && { phone }),
      ...(address && { address }),
      updatedAt: new Date().toISOString()
    };

    const updatedUser = db.updateOne('users', { id: req.params.id }, updates);

    if (!updatedUser) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    const { password, ...userWithoutPassword } = updatedUser;
    res.json({ success: true, message: 'User updated successfully', user: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update user' });
  }
});

// Delete user (admin only)
router.delete('/:id', verifyToken, isAdmin, (req, res) => {
  try {
    const deleted = db.deleteOne('users', { id: req.params.id });
    
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete user' });
  }
});

// Change user role (admin only)
router.patch('/:id/role', verifyToken, isAdmin, (req, res) => {
  try {
    const { role } = req.body;

    if (!['customer', 'seller', 'admin'].includes(role)) {
      return res.status(400).json({ success: false, error: 'Invalid role' });
    }

    const updatedUser = db.updateOne('users', { id: req.params.id }, {
      role,
      updatedAt: new Date().toISOString()
    });

    if (!updatedUser) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    const { password, ...userWithoutPassword } = updatedUser;
    res.json({ success: true, message: 'Role updated successfully', user: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update role' });
  }
});

module.exports = router;
