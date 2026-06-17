const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const favoriteRoutes = require('./routes/favorites');
const paymentRoutes = require('./routes/payment');
const statsRoutes = require('./routes/stats');

const app = express();
const PORT = process.env.PORT || 3000;

// ==================== MIDDLEWARE ====================

// CORS Configuration
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body Parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request Logging
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// ==================== ROUTES ====================

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'SkyStore E-Commerce API',
    version: '2.0.0',
    status: 'Running',
    endpoints: {
      authentication: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        profile: 'GET /api/auth/profile (requires token)',
        updateProfile: 'PUT /api/auth/profile (requires token)'
      },
      users: {
        getAll: 'GET /api/users (admin only)',
        getById: 'GET /api/users/:id',
        update: 'PUT /api/users/:id',
        delete: 'DELETE /api/users/:id (admin only)',
        changeRole: 'PATCH /api/users/:id/role (admin only)'
      },
      products: {
        getAll: 'GET /api/products',
        getById: 'GET /api/products/:id',
        create: 'POST /api/products (admin/seller)',
        update: 'PUT /api/products/:id (admin/seller)',
        delete: 'DELETE /api/products/:id (admin/seller)',
        search: 'GET /api/products/search?q=query',
        byCategory: 'GET /api/products/category/:category'
      },
      orders: {
        getAll: 'GET /api/orders (admin only)',
        getUserOrders: 'GET /api/orders/user/:userId',
        getById: 'GET /api/orders/:id',
        create: 'POST /api/orders',
        updateStatus: 'PATCH /api/orders/:id/status (admin/seller)'
      },
      favorites: {
        getUserFavorites: 'GET /api/favorites/user/:userId',
        add: 'POST /api/favorites',
        remove: 'DELETE /api/favorites/:id'
      },
      payment: {
        createIntent: 'POST /api/payment/create-intent',
        confirm: 'POST /api/payment/confirm',
        refund: 'POST /api/payment/refund (admin only)'
      },
      stats: {
        dashboard: 'GET /api/stats/dashboard (admin only)',
        sales: 'GET /api/stats/sales (admin/seller)'
      }
    },
    documentation: 'See API_DOCUMENTATION.md for detailed usage'
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/stats', statsRoutes);

// ==================== ERROR HANDLING ====================

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.path,
    method: req.method
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// ==================== SERVER START ====================

// Check if running on Vercel (serverless)
const isVercel = process.env.VERCEL === '1';

if (!isVercel) {
  app.listen(PORT, () => {
    console.log('\n╔══════════════════════════════════════════════════════════╗');
    console.log('║                                                          ║');
    console.log('║          🚀  SkyStore E-Commerce API Server             ║');
    console.log('║                                                          ║');
    console.log('╚══════════════════════════════════════════════════════════╝\n');
    console.log(`📡 Server running on: http://localhost:${PORT}`);
    console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📁 Data storage: ${path.join(__dirname, 'data')}`);
    console.log(`🔐 JWT Authentication: Enabled`);
    console.log(`💳 Payment Gateway: ${process.env.STRIPE_SECRET_KEY ? 'Configured' : 'Not configured'}`);
    console.log('\n📚 API Documentation: GET http://localhost:' + PORT + '/\n');
    console.log('✅ Ready to accept requests!\n');
  });
}

// Export for Vercel
module.exports = app;
