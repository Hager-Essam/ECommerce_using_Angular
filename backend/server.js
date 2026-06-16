const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Use in-memory database for Vercel (serverless), or file-based for local
const isVercel = process.env.VERCEL === '1';
const DB_FILE = path.join(__dirname, 'data', 'db.json');

// Initial database structure
let memoryDB = {
  users: [
    {
      fullName: "Admin User",
      email: "admin@skystore.com",
      password: "admin",
      role: "admin",
      id: "admin-1"
    },
    {
      fullName: "Standard User",
      email: "user@skystore.com",
      password: "user",
      role: "user",
      id: "user-1"
    }
  ],
  products: [
    {
      id: "1",
      title: "Essence Mascara Lash Princess",
      description: "The Essence Mascara Lash Princess Volume Mascara features a unique sculpted fiber brush.",
      category: "beauty",
      price: 9.99,
      stock: 40,
      thumbnail: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
      quantity: 1
    },
    {
      id: "3",
      title: "Powder Canister",
      description: "The Powder Canister is a finely milled setting powder designed to matte skin.",
      category: "beauty",
      price: 14.99,
      stock: 0,
      thumbnail: "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/thumbnail.webp"
    },
    {
      id: "4",
      title: "Elegant Gold Earring",
      price: 69.99,
      thumbnail: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&auto=format&fit=crop",
      stock: 3
    },
    {
      id: "5",
      title: "Gucci Bloom Luxury Perfume",
      price: 120,
      thumbnail: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&auto=format&fit=crop",
      stock: 2
    }
  ],
  orders: [],
  favorites: []
};

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Helper function to read database
const readDB = () => {
  if (isVercel) {
    // Use in-memory database for Vercel (serverless)
    return memoryDB;
  }
  
  try {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    return memoryDB;
  }
};

// Helper function to write to database
const writeDB = (data) => {
  if (isVercel) {
    // Update in-memory database for Vercel
    memoryDB = data;
    return true;
  }
  
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing to database:', error);
    return false;
  }
};

// Helper function to generate unique ID
const generateId = () => {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
};

// ==================== USERS ROUTES ====================

// Get all users
app.get('/users', (req, res) => {
  const db = readDB();
  res.json(db.users);
});

// Get user by ID
app.get('/users/:id', (req, res) => {
  const db = readDB();
  const user = db.users.find(u => u.id === req.params.id);
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// Create new user
app.post('/users', (req, res) => {
  const db = readDB();
  const newUser = {
    ...req.body,
    id: generateId(),
    role: req.body.role || 'user'
  };
  db.users.push(newUser);
  if (writeDB(db)) {
    res.status(201).json(newUser);
  } else {
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// Update user
app.put('/users/:id', (req, res) => {
  const db = readDB();
  const index = db.users.findIndex(u => u.id === req.params.id);
  if (index !== -1) {
    db.users[index] = { ...db.users[index], ...req.body, id: req.params.id };
    if (writeDB(db)) {
      res.json(db.users[index]);
    } else {
      res.status(500).json({ error: 'Failed to update user' });
    }
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// Delete user
app.delete('/users/:id', (req, res) => {
  const db = readDB();
  const index = db.users.findIndex(u => u.id === req.params.id);
  if (index !== -1) {
    db.users.splice(index, 1);
    if (writeDB(db)) {
      res.status(204).send();
    } else {
      res.status(500).json({ error: 'Failed to delete user' });
    }
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// ==================== PRODUCTS ROUTES ====================

// Get all products (with optional filtering)
app.get('/products', (req, res) => {
  const db = readDB();
  let products = db.products;
  
  // Filter by category if provided
  if (req.query.category) {
    products = products.filter(p => p.category === req.query.category);
  }
  
  // Filter by price range
  if (req.query.minPrice) {
    products = products.filter(p => p.price >= parseFloat(req.query.minPrice));
  }
  if (req.query.maxPrice) {
    products = products.filter(p => p.price <= parseFloat(req.query.maxPrice));
  }
  
  res.json(products);
});

// Get product by ID
app.get('/products/:id', (req, res) => {
  const db = readDB();
  const product = db.products.find(p => p.id === req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// Create new product
app.post('/products', (req, res) => {
  const db = readDB();
  const newProduct = {
    ...req.body,
    id: generateId(),
    quantity: req.body.quantity || 0
  };
  db.products.push(newProduct);
  if (writeDB(db)) {
    res.status(201).json(newProduct);
  } else {
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// Update product
app.put('/products/:id', (req, res) => {
  const db = readDB();
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index !== -1) {
    db.products[index] = { ...db.products[index], ...req.body, id: req.params.id };
    if (writeDB(db)) {
      res.json(db.products[index]);
    } else {
      res.status(500).json({ error: 'Failed to update product' });
    }
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// Delete product
app.delete('/products/:id', (req, res) => {
  const db = readDB();
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index !== -1) {
    db.products.splice(index, 1);
    if (writeDB(db)) {
      res.status(204).send();
    } else {
      res.status(500).json({ error: 'Failed to delete product' });
    }
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// ==================== ORDERS ROUTES ====================

// Get all orders
app.get('/orders', (req, res) => {
  const db = readDB();
  let orders = db.orders;
  
  // Filter by userId if provided
  if (req.query.userId) {
    orders = orders.filter(o => o.userId === req.query.userId);
  }
  
  res.json(orders);
});

// Get order by ID
app.get('/orders/:id', (req, res) => {
  const db = readDB();
  const order = db.orders.find(o => o.id === req.params.id);
  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});

// Create new order
app.post('/orders', (req, res) => {
  const db = readDB();
  const newOrder = {
    ...req.body,
    id: generateId(),
    date: new Date().toISOString().split('T')[0],
    status: req.body.status || 'Pending'
  };
  db.orders.push(newOrder);
  if (writeDB(db)) {
    res.status(201).json(newOrder);
  } else {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Update order
app.put('/orders/:id', (req, res) => {
  const db = readDB();
  const index = db.orders.findIndex(o => o.id === req.params.id);
  if (index !== -1) {
    db.orders[index] = { ...db.orders[index], ...req.body, id: req.params.id };
    if (writeDB(db)) {
      res.json(db.orders[index]);
    } else {
      res.status(500).json({ error: 'Failed to update order' });
    }
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});

// Delete order
app.delete('/orders/:id', (req, res) => {
  const db = readDB();
  const index = db.orders.findIndex(o => o.id === req.params.id);
  if (index !== -1) {
    db.orders.splice(index, 1);
    if (writeDB(db)) {
      res.status(204).send();
    } else {
      res.status(500).json({ error: 'Failed to delete order' });
    }
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});

// ==================== FAVORITES ROUTES ====================

// Get all favorites
app.get('/favorites', (req, res) => {
  const db = readDB();
  let favorites = db.favorites;
  
  // Filter by userId if provided
  if (req.query.userId) {
    favorites = favorites.filter(f => f.userId === req.query.userId);
  }
  
  res.json(favorites);
});

// Get favorite by ID
app.get('/favorites/:id', (req, res) => {
  const db = readDB();
  const favorite = db.favorites.find(f => f.id === req.params.id);
  if (favorite) {
    res.json(favorite);
  } else {
    res.status(404).json({ error: 'Favorite not found' });
  }
});

// Add to favorites
app.post('/favorites', (req, res) => {
  const db = readDB();
  
  // Check if already exists
  const exists = db.favorites.find(
    f => f.userId === req.body.userId && f.productId === req.body.productId
  );
  
  if (exists) {
    return res.status(400).json({ error: 'Product already in favorites' });
  }
  
  const newFavorite = {
    ...req.body,
    id: generateId()
  };
  db.favorites.push(newFavorite);
  if (writeDB(db)) {
    res.status(201).json(newFavorite);
  } else {
    res.status(500).json({ error: 'Failed to add to favorites' });
  }
});

// Remove from favorites
app.delete('/favorites/:id', (req, res) => {
  const db = readDB();
  const index = db.favorites.findIndex(f => f.id === req.params.id);
  if (index !== -1) {
    db.favorites.splice(index, 1);
    if (writeDB(db)) {
      res.status(204).send();
    } else {
      res.status(500).json({ error: 'Failed to remove from favorites' });
    }
  } else {
    res.status(404).json({ error: 'Favorite not found' });
  }
});

// ==================== AUTHENTICATION ROUTES ====================

// Login
app.post('/auth/login', (req, res) => {
  const db = readDB();
  const { email, password } = req.body;
  
  const user = db.users.find(u => u.email === email && u.password === password);
  
  if (user) {
    // Don't send password back
    const { password, ...userWithoutPassword } = user;
    res.json({
      success: true,
      user: userWithoutPassword,
      token: 'mock-jwt-token-' + user.id // In production, use real JWT
    });
  } else {
    res.status(401).json({ 
      success: false, 
      error: 'Invalid email or password' 
    });
  }
});

// Register
app.post('/auth/register', (req, res) => {
  const db = readDB();
  const { email } = req.body;
  
  // Check if user already exists
  const existingUser = db.users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ 
      success: false, 
      error: 'User already exists' 
    });
  }
  
  const newUser = {
    ...req.body,
    id: generateId(),
    role: 'user'
  };
  db.users.push(newUser);
  
  if (writeDB(db)) {
    const { password, ...userWithoutPassword } = newUser;
    res.status(201).json({
      success: true,
      user: userWithoutPassword,
      token: 'mock-jwt-token-' + newUser.id
    });
  } else {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to create user' 
    });
  }
});

// ==================== HEALTH CHECK ====================

app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'E-Commerce API', 
    version: '1.0.0',
    endpoints: {
      users: '/users',
      products: '/products',
      orders: '/orders',
      favorites: '/favorites',
      auth: '/auth/login, /auth/register'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
if (!isVercel) {
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📊 Database file: ${DB_FILE}`);
  });
}

// Export for Vercel serverless
module.exports = app;
