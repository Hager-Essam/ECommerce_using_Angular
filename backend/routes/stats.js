const express = require('express');
const router = express.Router();
const db = require('../utils/database');
const { verifyToken, isAdmin, isSellerOrAdmin } = require('../middleware/auth');

// Dashboard statistics (admin only)
router.get('/dashboard', verifyToken, isAdmin, (req, res) => {
  try {
    const users = db.getCollection('users');
    const products = db.getCollection('products');
    const orders = db.getCollection('orders');
    const payments = db.getCollection('payments');

    // Calculate statistics
    const totalUsers = users.length;
    const totalProducts = products.length;
    const totalOrders = orders.length;
    
    const totalRevenue = payments
      .filter(p => p.status === 'completed')
      .reduce((sum, p) => sum + p.amount, 0);

    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const processingOrders = orders.filter(o => o.status === 'processing').length;
    const completedOrders = orders.filter(o => o.status === 'delivered').length;

    // User statistics
    const customerCount = users.filter(u => u.role === 'customer').length;
    const sellerCount = users.filter(u => u.role === 'seller').length;
    const adminCount = users.filter(u => u.role === 'admin').length;

    // Product statistics
    const activeProducts = products.filter(p => p.isActive).length;
    const outOfStockProducts = products.filter(p => p.stock === 0).length;
    const lowStockProducts = products.filter(p => p.stock > 0 && p.stock < 10).length;

    // Category breakdown
    const categoryCounts = {};
    products.forEach(p => {
      categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
    });

    res.json({
      success: true,
      stats: {
        overview: {
          totalUsers,
          totalProducts,
          totalOrders,
          totalRevenue: totalRevenue.toFixed(2)
        },
        orders: {
          pending: pendingOrders,
          processing: processingOrders,
          completed: completedOrders,
          total: totalOrders
        },
        users: {
          customers: customerCount,
          sellers: sellerCount,
          admins: adminCount,
          total: totalUsers
        },
        products: {
          active: activeProducts,
          outOfStock: outOfStockProducts,
          lowStock: lowStockProducts,
          total: totalProducts
        },
        categories: categoryCounts
      }
    });

  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch dashboard statistics'
    });
  }
});

// Sales statistics (admin/seller)
router.get('/sales', verifyToken, isSellerOrAdmin, (req, res) => {
  try {
    const { startDate, endDate, period } = req.query;
    
    let orders = db.getCollection('orders');
    let payments = db.getCollection('payments');

    // Filter by seller if not admin
    if (req.user.role === 'seller') {
      const sellerProducts = db.findMany('products', { sellerId: req.user.id });
      const sellerProductIds = sellerProducts.map(p => p.id);
      
      orders = orders.filter(order => 
        order.items.some(item => sellerProductIds.includes(item.productId))
      );
    }

    // Filter by date range
    if (startDate) {
      orders = orders.filter(o => new Date(o.createdAt) >= new Date(startDate));
      payments = payments.filter(p => new Date(p.createdAt) >= new Date(startDate));
    }
    if (endDate) {
      orders = orders.filter(o => new Date(o.createdAt) <= new Date(endDate));
      payments = payments.filter(p => new Date(p.createdAt) <= new Date(endDate));
    }

    const totalSales = payments
      .filter(p => p.status === 'completed')
      .reduce((sum, p) => sum + p.amount, 0);

    const totalOrders = orders.length;
    const averageOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;

    // Sales by status
    const completedSales = orders.filter(o => o.status === 'delivered').length;
    const pendingSales = orders.filter(o => o.status === 'pending').length;
    const cancelledSales = orders.filter(o => o.status === 'cancelled').length;

    // Group by period if specified
    let salesByPeriod = {};
    if (period) {
      orders.forEach(order => {
        let key;
        const date = new Date(order.createdAt);
        
        if (period === 'day') {
          key = date.toISOString().split('T')[0];
        } else if (period === 'month') {
          key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        } else if (period === 'year') {
          key = String(date.getFullYear());
        }

        if (!salesByPeriod[key]) {
          salesByPeriod[key] = { count: 0, revenue: 0 };
        }
        salesByPeriod[key].count++;
        salesByPeriod[key].revenue += order.totalAmount;
      });
    }

    res.json({
      success: true,
      stats: {
        totalSales: totalSales.toFixed(2),
        totalOrders,
        averageOrderValue: averageOrderValue.toFixed(2),
        completedOrders: completedSales,
        pendingOrders: pendingSales,
        cancelledOrders: cancelledSales,
        ...(Object.keys(salesByPeriod).length > 0 && { salesByPeriod })
      }
    });

  } catch (error) {
    console.error('Get sales stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch sales statistics'
    });
  }
});

// Product performance (admin/seller)
router.get('/products/performance', verifyToken, isSellerOrAdmin, (req, res) => {
  try {
    let products = db.getCollection('products');
    const orders = db.getCollection('orders');

    // Filter by seller if not admin
    if (req.user.role === 'seller') {
      products = products.filter(p => p.sellerId === req.user.id);
    }

    // Calculate sales for each product
    const productSales = {};
    orders.forEach(order => {
      order.items.forEach(item => {
        if (!productSales[item.productId]) {
          productSales[item.productId] = {
            totalSold: 0,
            revenue: 0
          };
        }
        productSales[item.productId].totalSold += item.quantity;
        productSales[item.productId].revenue += item.price * item.quantity;
      });
    });

    // Combine with product details
    const performanceData = products.map(product => ({
      id: product.id,
      title: product.title,
      category: product.category,
      price: product.price,
      stock: product.stock,
      totalSold: productSales[product.id]?.totalSold || 0,
      revenue: productSales[product.id]?.revenue || 0
    }));

    // Sort by revenue
    performanceData.sort((a, b) => b.revenue - a.revenue);

    res.json({
      success: true,
      count: performanceData.length,
      products: performanceData,
      topSelling: performanceData.slice(0, 10)
    });

  } catch (error) {
    console.error('Get product performance error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch product performance'
    });
  }
});

module.exports = router;
