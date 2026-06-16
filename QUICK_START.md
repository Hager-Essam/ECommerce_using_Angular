# 🚀 Quick Start Guide

## The Easiest Way to Run This Project

### Windows Users

Simply double-click `start-app.bat` and choose your backend option!

The script will:
- ✅ Check if Node.js is installed
- ✅ Install dependencies automatically
- ✅ Start both backend and frontend servers
- ✅ Open them in separate terminal windows

---

## Manual Setup

### Step 1: Install Dependencies

```bash
# Install frontend dependencies
cd e-commerce-by-angular-main
npm install

# Install backend dependencies (for Node.js backend option)
cd backend
npm install
cd ..
```

### Step 2: Choose Your Backend

#### Option A: Node.js Backend (Recommended)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm start
```

#### Option B: JSON Server (Quick Test)

**Terminal 1 - Backend:**
```bash
json-server --watch db.json --port 3000
```

**Terminal 2 - Frontend:**
```bash
npm start
```

### Step 3: Access the Application

Open your browser and go to: **http://localhost:4200**

API is available at: **http://localhost:3000**

---

## 🔐 Test Accounts

| Role  | Email                  | Password |
|-------|------------------------|----------|
| Admin | admin@skystore.com     | admin    |
| User  | user@skystore.com      | user     |

---

## 📁 What Was Created

### New Files:
```
backend/
├── server.js              # Express server with full REST API
├── package.json           # Backend dependencies
├── .env                   # Environment configuration
├── .gitignore            # Git ignore rules
├── README.md             # Backend documentation
└── data/
    └── db.json           # Database file

start-app.bat             # Windows batch script to run everything
SETUP_GUIDE.md           # Detailed setup instructions
QUICK_START.md           # This file!
```

---

## 🔧 Key Features of the Node.js Backend

✅ **Full RESTful API** - Complete CRUD operations for all resources
✅ **Authentication Endpoints** - Login and registration
✅ **CORS Enabled** - Works seamlessly with Angular
✅ **Query Parameters** - Filter products by category, price, etc.
✅ **Error Handling** - Proper error responses
✅ **Auto-reload** - Server restarts automatically during development

---

## 📚 API Examples

### Get All Products
```bash
GET http://localhost:3000/products
```

### Filter Products by Category
```bash
GET http://localhost:3000/products?category=beauty
```

### Filter Products by Price Range
```bash
GET http://localhost:3000/products?minPrice=10&maxPrice=100
```

### Login
```bash
POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "email": "user@skystore.com",
  "password": "user"
}
```

### Create New Product
```bash
POST http://localhost:3000/products
Content-Type: application/json

{
  "title": "New Product",
  "price": 29.99,
  "category": "beauty",
  "stock": 10,
  "thumbnail": "https://example.com/image.jpg",
  "description": "Product description"
}
```

---

## 🐛 Troubleshooting

### "Port already in use"
- **Backend:** Change port in `backend/.env`
- **Frontend:** Run `ng serve --port 4300`

### "Module not found"
Run `npm install` in both the root and backend directories

### "Cannot connect to backend"
Make sure the backend server is running on port 3000

### "CORS error"
The backend has CORS enabled by default. Check your browser console for details.

---

## 🎯 Next Steps

1. ✅ Project is running!
2. 🔄 Customize the API endpoints in `backend/server.js`
3. 🔄 Update Angular services to use the new API
4. 🔄 Add more features (JWT auth, file uploads, etc.)
5. 🔄 Connect to a real database (MongoDB, PostgreSQL)

---

## 📞 Need Help?

- **Full Setup Guide:** See `SETUP_GUIDE.md`
- **Backend API Docs:** See `backend/README.md`
- **Angular Docs:** https://angular.dev
- **Express Docs:** https://expressjs.com

Happy coding! 🎉
