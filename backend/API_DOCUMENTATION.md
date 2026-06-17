# 📚 SkyStore E-Commerce API Documentation

Complete RESTful API with JWT authentication, role-based access control, and payment processing.

---

## 🔐 Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 👥 User Roles

- **Customer** - Can browse, purchase, and manage their own orders
- **Seller** - Can manage their own products + all customer privileges
- **Admin** - Full access to all resources

---

## 📍 Base URL

```
Local: http://localhost:3000
Production: https://your-api.vercel.app
```

---

## 🔑 Authentication Endpoints

### Register
```http
POST /api/auth/register
```

**Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "fullName": "John Doe",
  "role": "customer",  // optional: customer, seller, admin
  "phone": "+1234567890",  // optional
  "address": "123 Main St"  // optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "fullName": "John Doe",
    "role": "customer",
    "createdAt": "2026-06-16T10:00:00.000Z"
  }
}
```

### Login
```http
POST /api/auth/login
```

**Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Get Profile
```http
GET /api/auth/profile
```
**Auth Required:** Yes

### Update Profile
```http
PUT /api/auth/profile
```
**Auth Required:** Yes

**Body:**
```json
{
  "fullName": "John Updated",
  "phone": "+1234567890",
  "address": "456 New St"
}
```

### Change Password
```http
PUT /api/auth/change-password
```
**Auth Required:** Yes

**Body:**
```json
{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword123"
}
```

---

## 🛍️ Products Endpoints

### Get All Products
```http
GET /api/products
```

**Query Parameters:**
- `category` - Filter by category
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `search` - Search in title/description
- `sort` - Sort by: price-asc, price-desc, name-asc, name-desc, newest
- `sellerId` - Filter by seller

**Example:**
```
GET /api/products?category=beauty&minPrice=10&maxPrice=100&sort=price-asc
```

### Get Product by ID
```http
GET /api/products/:id
```

### Search Products
```http
GET /api/products/search/query?q=mascara
```

### Get Products by Category
```http
GET /api/products/category/beauty
```

### Create Product
```http
POST /api/products
```
**Auth Required:** Yes (Seller or Admin)

**Body:**
```json
{
  "title": "New Product",
  "description": "Product description",
  "price": 29.99,
  "stock": 100,
  "category": "beauty",
  "thumbnail": "https://example.com/image.jpg",
  "images": ["url1", "url2"]
}
```

### Update Product
```http
PUT /api/products/:id
```
**Auth Required:** Yes (Owner or Admin)

### Delete Product
```http
DELETE /api/products/:id
```
**Auth Required:** Yes (Owner or Admin)

### Update Stock
```http
PATCH /api/products/:id/stock
```
**Auth Required:** Yes (Owner or Admin)

**Body:**
```json
{
  "stock": 50
}
```

---

## 📦 Orders Endpoints

### Get All Orders
```http
GET /api/orders
```
**Auth Required:** Yes (Admin only)

### Get User Orders
```http
GET /api/orders/user/:userId
```
**Auth Required:** Yes (Owner or Admin)

### Get Order by ID
```http
GET /api/orders/:id
```
**Auth Required:** Yes (Owner or Admin)

### Create Order
```http
POST /api/orders
```
**Auth Required:** Yes

**Body:**
```json
{
  "items": [
    {
      "productId": "product-id",
      "title": "Product Name",
      "price": 29.99,
      "quantity": 2
    }
  ],
  "totalAmount": 59.98,
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zip": "10001",
    "country": "USA"
  },
  "paymentMethod": "card",
  "notes": "Optional notes"
}
```

### Update Order Status
```http
PATCH /api/orders/:id/status
```
**Auth Required:** Yes (Admin or Seller)

**Body:**
```json
{
  "status": "processing"
}
```
**Valid statuses:** pending, processing, shipped, delivered, cancelled

### Cancel Order
```http
PATCH /api/orders/:id/cancel
```
**Auth Required:** Yes (Owner or Admin)

---

## ❤️ Favorites Endpoints

### Get User Favorites
```http
GET /api/favorites/user/:userId
```
**Auth Required:** Yes (Owner or Admin)

**Response includes populated product details**

### Add to Favorites
```http
POST /api/favorites
```
**Auth Required:** Yes

**Body:**
```json
{
  "productId": "product-id"
}
```

### Remove from Favorites
```http
DELETE /api/favorites/:id
```
**Auth Required:** Yes (Owner)

### Remove by Product ID
```http
DELETE /api/favorites/product/:productId
```
**Auth Required:** Yes

---

## 💳 Payment Endpoints

### Create Payment Intent
```http
POST /api/payment/create-intent
```
**Auth Required:** Yes

**Body:**
```json
{
  "amount": 99.99,
  "currency": "USD",
  "orderId": "order-id",
  "paymentMethod": "card"
}
```

### Confirm Payment
```http
POST /api/payment/confirm
```
**Auth Required:** Yes

**Body:**
```json
{
  "paymentId": "payment-id",
  "paymentMethodId": "pm_xxxxx"
}
```

### Get Payment
```http
GET /api/payment/:id
```
**Auth Required:** Yes (Owner or Admin)

### Get User Payments
```http
GET /api/payment/user/:userId
```
**Auth Required:** Yes (Owner or Admin)

### Refund Payment
```http
POST /api/payment/refund
```
**Auth Required:** Yes (Admin only)

**Body:**
```json
{
  "paymentId": "payment-id",
  "reason": "Customer request"
}
```

---

## 👤 Users Management Endpoints

### Get All Users
```http
GET /api/users
```
**Auth Required:** Yes (Admin only)

### Get User by ID
```http
GET /api/users/:id
```
**Auth Required:** Yes (Owner or Admin)

### Update User
```http
PUT /api/users/:id
```
**Auth Required:** Yes (Owner or Admin)

### Delete User
```http
DELETE /api/users/:id
```
**Auth Required:** Yes (Admin only)

### Change User Role
```http
PATCH /api/users/:id/role
```
**Auth Required:** Yes (Admin only)

**Body:**
```json
{
  "role": "seller"
}
```

---

## 📊 Statistics Endpoints

### Dashboard Stats
```http
GET /api/stats/dashboard
```
**Auth Required:** Yes (Admin only)

**Response:**
```json
{
  "success": true,
  "stats": {
    "overview": {
      "totalUsers": 150,
      "totalProducts": 200,
      "totalOrders": 500,
      "totalRevenue": "15000.00"
    },
    "orders": {
      "pending": 10,
      "processing": 5,
      "completed": 485,
      "total": 500
    },
    "users": {
      "customers": 140,
      "sellers": 8,
      "admins": 2,
      "total": 150
    },
    "products": {
      "active": 180,
      "outOfStock": 10,
      "lowStock": 20,
      "total": 200
    }
  }
}
```

### Sales Statistics
```http
GET /api/stats/sales?startDate=2026-01-01&endDate=2026-12-31&period=month
```
**Auth Required:** Yes (Admin or Seller)

**Query Parameters:**
- `startDate` - Start date (YYYY-MM-DD)
- `endDate` - End date (YYYY-MM-DD)
- `period` - Group by: day, month, year

### Product Performance
```http
GET /api/stats/products/performance
```
**Auth Required:** Yes (Admin or Seller)

---

## 🏥 Health & Info Endpoints

### Health Check
```http
GET /health
```

### API Information
```http
GET /
```

---

## 🔒 Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Error message",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": "Access denied. No token provided."
}
```

### 403 Forbidden
```json
{
  "success": false,
  "error": "Access denied. Admin privileges required."
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "error": "Internal server error"
}
```

---

## 📝 Notes

1. **JWT Token**: Include in all authenticated requests
2. **Role-Based Access**: Endpoints respect user roles
3. **Data Validation**: All inputs are validated
4. **Stock Management**: Automatic stock updates on orders
5. **Payment Integration**: Ready for Stripe/PayPal integration

---

## 🚀 Quick Start Example

```javascript
// 1. Register
const registerResponse = await fetch('http://localhost:3000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'password123',
    fullName: 'John Doe'
  })
});

const { token } = await registerResponse.json();

// 2. Get Products
const productsResponse = await fetch('http://localhost:3000/api/products', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

const { products } = await productsResponse.json();

// 3. Create Order
const orderResponse = await fetch('http://localhost:3000/api/orders', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    items: [{
      productId: products[0].id,
      title: products[0].title,
      price: products[0].price,
      quantity: 1
    }],
    totalAmount: products[0].price,
    shippingAddress: {...}
  })
});
```

---

**API Version:** 2.0.0  
**Last Updated:** June 16, 2026  
**Status:** Production Ready ✅
