# 🚀 Complete Deployment Guide - Frontend & Backend on Vercel

This guide covers deploying both Angular frontend and Node.js backend to Vercel.

---

## 📋 Overview

You have two parts to deploy:
1. **Angular Frontend** - Your e-commerce web application
2. **Node.js Backend** - Your REST API server

---

## Part 1: Deploy Backend to Vercel ⚡

### Quick Steps:

```bash
# 1. Install Vercel CLI globally
npm install -g vercel

# 2. Login to Vercel
vercel login

# 3. Navigate to backend folder
cd e-commerce-by-angular-main/backend

# 4. Deploy
vercel

# 5. Deploy to production
vercel --prod
```

### You'll Get a URL Like:
```
https://e-commerce-backend-xyz.vercel.app
```

**⚠️ IMPORTANT:** Copy this URL - you'll need it for the frontend!

---

## Part 2: Configure Frontend to Use Deployed Backend 🔧

### Option 1: Using Environment Files (Best Practice)

#### Step 1: Create Environment Files

**File: `src/environments/environment.development.ts`**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

**File: `src/environments/environment.ts`**
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://YOUR-BACKEND-URL.vercel.app'  // Replace with your actual backend URL
};
```

#### Step 2: Update angular.json

Make sure these configurations exist in `angular.json`:

```json
{
  "projects": {
    "your-app": {
      "architect": {
        "build": {
          "configurations": {
            "production": {
              "fileReplacements": [
                {
                  "replace": "src/environments/environment.ts",
                  "with": "src/environments/environment.production.ts"
                }
              ]
            }
          }
        }
      }
    }
  }
}
```

#### Step 3: Update Your Services

Update all your API services to use the environment:

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get(this.apiUrl);
  }

  getProductById(id: string) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
}
```

Do this for ALL services:
- `UserService`
- `OrderService`
- `AuthService`
- `FavoriteService`

---

### Option 2: Direct Configuration (Quick but Not Ideal)

Find all API URLs in your services and update them:

```typescript
// Before
private apiUrl = 'http://localhost:3000/products';

// After
private apiUrl = 'https://YOUR-BACKEND-URL.vercel.app/products';
```

---

## Part 3: Deploy Frontend to Vercel 🎨

### Method A: Vercel CLI (Recommended)

```bash
# 1. Go to project root (where angular.json is)
cd e-commerce-by-angular-main

# 2. Build the project
npm run build

# 3. Deploy to Vercel
vercel

# 4. Deploy to production
vercel --prod
```

### Method B: GitHub + Vercel Dashboard

#### Step 1: Push to GitHub

```bash
cd e-commerce-by-angular-main
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/e-commerce-frontend.git
git push -u origin main
```

#### Step 2: Import to Vercel

1. Go to https://vercel.com/dashboard
2. Click **"Add New"** → **"Project"**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset:** Angular
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist/your-app-name/browser` (check your dist folder structure)
   - **Install Command:** `npm install`

5. Add Environment Variable:
   - Key: `API_URL`
   - Value: `https://YOUR-BACKEND-URL.vercel.app`

6. Click **"Deploy"**

---

## 🔍 Testing Your Deployment

### Test Backend

1. Open: `https://YOUR-BACKEND.vercel.app/`
   - Should show API info

2. Test products: `https://YOUR-BACKEND.vercel.app/products`
   - Should return product list

3. Test login:
```bash
curl -X POST https://YOUR-BACKEND.vercel.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@skystore.com","password":"user"}'
```

### Test Frontend

1. Open: `https://YOUR-FRONTEND.vercel.app/`
2. Try browsing products
3. Try logging in with test credentials:
   - Email: `user@skystore.com`
   - Password: `user`

---

## ⚠️ Important Warnings

### 1. Data Persistence Issue

**Problem:** Vercel serverless functions don't persist data between requests.

**Impact:** 
- ❌ New products/users will disappear after a few minutes
- ❌ Orders will be lost
- ❌ Changes won't persist

**Solution:** Use a real database (see below)

### 2. CORS Configuration

Make sure your backend allows requests from your frontend domain.

Update `server.js`:
```javascript
const allowedOrigins = [
  'https://YOUR-FRONTEND.vercel.app',
  'http://localhost:4200'
];

app.use(cors({
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
```

---

## 🗄️ Adding a Real Database (Required for Production)

### Option 1: MongoDB Atlas (Easiest)

#### Step 1: Create MongoDB Cluster

1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Create database user
4. Whitelist all IPs: `0.0.0.0/0`
5. Get connection string

#### Step 2: Install Mongoose

```bash
cd backend
npm install mongoose
```

#### Step 3: Create Database Connection

**File: `backend/config/database.js`**
```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ MongoDB connected');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
```

#### Step 4: Create Models

**File: `backend/models/Product.js`**
```javascript
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: String,
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  thumbnail: String,
  quantity: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
```

#### Step 5: Update server.js

```javascript
const connectDB = require('./config/database');
const Product = require('./models/Product');

// Connect to database
if (process.env.MONGODB_URI) {
  connectDB();
}

// Update product routes to use MongoDB
app.get('/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/products', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

#### Step 6: Add Environment Variable to Vercel

1. Go to Vercel dashboard
2. Select your backend project
3. Go to **Settings** → **Environment Variables**
4. Add:
   - Key: `MONGODB_URI`
   - Value: `mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority`
5. Redeploy

---

### Option 2: Vercel Postgres

1. In Vercel dashboard, go to **Storage** tab
2. Create **Postgres** database
3. Copy connection details
4. Install pg: `npm install pg`
5. Update code to use PostgreSQL

---

### Option 3: Firebase Firestore

1. Create project at https://firebase.google.com
2. Install: `npm install firebase-admin`
3. Add service account JSON to Vercel environment
4. Use Firestore for all operations

---

## 📝 Complete Deployment Checklist

### Backend Deployment
- [ ] `vercel.json` file created
- [ ] Backend deployed to Vercel
- [ ] Backend URL copied
- [ ] API endpoints tested (products, auth, etc.)
- [ ] Environment variables set on Vercel
- [ ] (Optional) Database connected

### Frontend Deployment
- [ ] Environment files created
- [ ] All services updated to use environment.apiUrl
- [ ] Backend URL configured in environment files
- [ ] Frontend built successfully
- [ ] Frontend deployed to Vercel
- [ ] Frontend URL obtained
- [ ] Website loads correctly

### Testing
- [ ] Frontend can fetch products from backend
- [ ] Login works
- [ ] Registration works
- [ ] Add to cart works
- [ ] Orders can be placed
- [ ] Admin dashboard works (if applicable)

### Production Ready
- [ ] CORS configured with specific origins
- [ ] Real database connected
- [ ] Environment variables secured
- [ ] Error handling tested
- [ ] Performance tested

---

## 🚀 Quick Deploy Commands

```bash
# Backend
cd backend
vercel --prod

# Frontend
cd ..
vercel --prod
```

---

## 🆘 Troubleshooting

### Frontend can't connect to backend
- ✅ Check environment.apiUrl is correct
- ✅ Verify CORS is configured in backend
- ✅ Check browser console for errors
- ✅ Test backend URL directly in browser

### Data not persisting
- ⚠️ You MUST use a real database
- The in-memory database is only for testing

### Build fails on Vercel
- ✅ Run `npm run build` locally first
- ✅ Check for TypeScript errors
- ✅ Verify all dependencies are in package.json

### API returns 404
- ✅ Check vercel.json routes
- ✅ Verify API endpoint URLs
- ✅ Check Vercel function logs

---

## 📚 Resources

- **Vercel Docs:** https://vercel.com/docs
- **Angular Deployment:** https://angular.dev/tools/cli/deployment
- **MongoDB Atlas:** https://www.mongodb.com/docs/atlas/
- **Vercel Environment Variables:** https://vercel.com/docs/environment-variables

---

## 🎉 You're Done!

Your e-commerce application is now live on Vercel!

**Frontend:** `https://your-app.vercel.app`
**Backend:** `https://your-api.vercel.app`

Remember to connect a real database for production use! 🗄️
