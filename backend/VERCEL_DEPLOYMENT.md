# 🚀 Deploy Backend to Vercel

This guide will help you deploy the Node.js backend to Vercel.

## Prerequisites

- A Vercel account (sign up at https://vercel.com)
- Vercel CLI installed (optional but recommended)

---

## Method 1: Deploy via Vercel CLI (Recommended)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy from Backend Directory

```bash
cd backend
vercel
```

Follow the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Your account
- **Link to existing project?** → No
- **Project name?** → e-commerce-backend (or your choice)
- **Directory?** → ./ (current directory)
- **Override settings?** → No

### Step 4: Deploy to Production

After the initial deployment, deploy to production:

```bash
vercel --prod
```

### Step 5: Get Your Backend URL

Vercel will give you a URL like:
```
https://e-commerce-backend.vercel.app
```

---

## Method 2: Deploy via Vercel Dashboard

### Step 1: Push Backend to GitHub

1. Create a new GitHub repository
2. Push only the `backend` folder to it:

```bash
cd backend
git init
git add .
git commit -m "Initial backend commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/e-commerce-backend.git
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to https://vercel.com/dashboard
2. Click **"Add New"** → **"Project"**
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset:** Other
   - **Root Directory:** ./ (leave default)
   - **Build Command:** (leave empty)
   - **Output Directory:** (leave empty)
5. Click **"Deploy"**

---

## Step 3: Update Angular Frontend to Use Backend URL

After deployment, you need to update your Angular app to use the Vercel backend URL.

### Option A: Environment Files (Recommended)

1. Create environment files in Angular:

**src/environments/environment.development.ts:**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

**src/environments/environment.ts:**
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://YOUR-BACKEND.vercel.app'
};
```

2. Update your services to use the environment:

```typescript
import { environment } from '../environments/environment';

export class ProductService {
  private apiUrl = environment.apiUrl + '/products';
  // ...
}
```

### Option B: Direct Update

Update all API calls in your Angular services:

```typescript
// Before
private apiUrl = 'http://localhost:3000/products';

// After
private apiUrl = 'https://YOUR-BACKEND.vercel.app/products';
```

---

## Important Notes

### ⚠️ In-Memory Database on Vercel

Vercel uses **serverless functions**, which means:
- ✅ Each request is handled independently
- ❌ Data is NOT persistent between requests
- 🔄 Database resets on each deployment

**Solution:** For production, you MUST use a real database:
- MongoDB Atlas (free tier available)
- PostgreSQL (Neon, Supabase)
- Firebase Firestore
- PlanetScale MySQL

### 🔐 CORS Configuration

The backend is configured to allow all origins. For production, update CORS in `server.js`:

```javascript
const allowedOrigins = [
  'https://your-frontend.vercel.app',
  'http://localhost:4200' // for local development
];

app.use(cors({
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));
```

---

## Testing Your Deployed Backend

### Test with Browser

Visit: `https://YOUR-BACKEND.vercel.app/`

You should see:
```json
{
  "message": "E-Commerce API",
  "version": "1.0.0",
  "endpoints": {
    "users": "/users",
    "products": "/products",
    "orders": "/orders",
    "favorites": "/favorites",
    "auth": "/auth/login, /auth/register"
  }
}
```

### Test Products Endpoint

Visit: `https://YOUR-BACKEND.vercel.app/products`

### Test with Postman or cURL

```bash
# Get all products
curl https://YOUR-BACKEND.vercel.app/products

# Login
curl -X POST https://YOUR-BACKEND.vercel.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@skystore.com","password":"user"}'
```

---

## Troubleshooting

### "Function Invocation Failed"
- Check Vercel logs in the dashboard
- Make sure `vercel.json` is present
- Verify all dependencies are in `package.json`

### "CORS Error"
- Update CORS configuration in `server.js`
- Add your frontend URL to allowed origins

### "Module Not Found"
- Run `npm install` locally to update `package-lock.json`
- Commit and redeploy

### "API Returns Empty Data"
- Remember: In-memory database resets on serverless
- Use a real database for persistent data

---

## Next Steps: Add a Real Database

### Option 1: MongoDB Atlas (Recommended)

1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Install mongoose: `npm install mongoose`
5. Update `server.js` to use MongoDB

### Option 2: Vercel Postgres

1. In Vercel dashboard, go to Storage
2. Create a Postgres database
3. Install pg: `npm install pg`
4. Use environment variables for connection

### Option 3: Firebase

1. Create project at https://firebase.google.com
2. Install: `npm install firebase-admin`
3. Use Firestore for data storage

---

## Environment Variables on Vercel

Set environment variables in Vercel dashboard:

1. Go to your project settings
2. Navigate to **Environment Variables**
3. Add variables:
   - `NODE_ENV` → `production`
   - `DATABASE_URL` → (your database connection string)
   - `JWT_SECRET` → (random secret for auth tokens)

Access them in code:
```javascript
const dbUrl = process.env.DATABASE_URL;
```

---

## Deployment Commands Reference

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View logs
vercel logs

# List deployments
vercel ls

# Remove deployment
vercel rm [deployment-url]
```

---

## Your Deployment Checklist

- [ ] Backend deployed to Vercel
- [ ] Backend URL obtained
- [ ] Angular environment files updated with backend URL
- [ ] Frontend redeployed with new backend URL
- [ ] CORS configured correctly
- [ ] API endpoints tested
- [ ] Authentication tested
- [ ] (Optional) Real database connected

---

## Support

- **Vercel Docs:** https://vercel.com/docs
- **Vercel CLI:** https://vercel.com/docs/cli
- **Serverless Functions:** https://vercel.com/docs/functions

Good luck with your deployment! 🚀
