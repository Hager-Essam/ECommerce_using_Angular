# ✅ Deployment Checklist

Use this checklist to track your deployment progress.

---

## 📝 Your Deployment Information

Fill this out as you deploy:

### Backend Deployment
- [ ] Backend deployed to Vercel
- **Backend URL:** `_________________________________`
- **Deployment Date:** `_________________________________`

### Frontend Deployment
- [ ] Frontend deployed to Vercel
- **Frontend URL:** `_________________________________`
- **Deployment Date:** `_________________________________`

### Database (Optional)
- [ ] Database connected
- **Database Type:** MongoDB / PostgreSQL / Firebase (circle one)
- **Database Provider:** `_________________________________`

---

## 🚀 Deployment Steps

### Phase 1: Backend Deployment (15 minutes)

- [ ] **Step 1.1:** Install Vercel CLI
  ```bash
  npm install -g vercel
  ```

- [ ] **Step 1.2:** Login to Vercel
  ```bash
  vercel login
  ```

- [ ] **Step 1.3:** Navigate to backend folder
  ```bash
  cd e-commerce-by-angular-main\backend
  ```

- [ ] **Step 1.4:** Deploy to Vercel
  ```bash
  vercel
  ```

- [ ] **Step 1.5:** Deploy to production
  ```bash
  vercel --prod
  ```

- [ ] **Step 1.6:** Copy backend URL
  ```
  Write it here: _________________________________
  ```

- [ ] **Step 1.7:** Test backend
  ```
  Open: https://YOUR-BACKEND-URL.vercel.app/products
  ```

---

### Phase 2: Frontend Configuration (10 minutes)

- [ ] **Step 2.1:** Create/update environment files
  - [ ] `src/environments/environment.ts` created
  - [ ] `src/environments/environment.development.ts` created

- [ ] **Step 2.2:** Add backend URL to environment.ts
  ```typescript
  apiUrl: 'https://YOUR-BACKEND-URL.vercel.app'
  ```

- [ ] **Step 2.3:** Find all service files that make API calls:
  - [ ] `src/app/services/product.service.ts`
  - [ ] `src/app/services/auth.service.ts`
  - [ ] `src/app/services/order.service.ts`
  - [ ] `src/app/services/user.service.ts`
  - [ ] `src/app/services/favorite.service.ts`
  - [ ] Other: `_________________________________`

- [ ] **Step 2.4:** Update all services to use environment.apiUrl
  ```typescript
  import { environment } from '../../environments/environment';
  private apiUrl = `${environment.apiUrl}/products`;
  ```

- [ ] **Step 2.5:** Build locally to test
  ```bash
  npm run build
  ```

---

### Phase 3: Frontend Deployment (5 minutes)

- [ ] **Step 3.1:** Commit changes (if using Git)
  ```bash
  git add .
  git commit -m "Connect frontend to deployed backend"
  git push
  ```

- [ ] **Step 3.2:** Deploy to Vercel
  ```bash
  cd e-commerce-by-angular-main
  vercel --prod
  ```

- [ ] **Step 3.3:** Copy frontend URL
  ```
  Write it here: _________________________________
  ```

---

### Phase 4: Testing (10 minutes)

- [ ] **Backend Tests**
  - [ ] Health check works: `/health`
  - [ ] Products endpoint: `/products`
  - [ ] Single product: `/products/1`
  - [ ] Login endpoint: `/auth/login`
  - [ ] Register endpoint: `/auth/register`

- [ ] **Frontend Tests**
  - [ ] Home page loads
  - [ ] Products display correctly
  - [ ] Product images load
  - [ ] Login page works
  - [ ] Can login with test credentials:
    - Email: `user@skystore.com`
    - Password: `user`
  - [ ] Cart functionality works
  - [ ] Checkout works (if implemented)
  - [ ] Admin dashboard (if implemented)

- [ ] **Integration Tests**
  - [ ] Frontend successfully calls backend
  - [ ] No CORS errors in browser console
  - [ ] API responses are correct
  - [ ] Authentication works end-to-end

---

### Phase 5: CORS Configuration (5 minutes)

- [ ] **Step 5.1:** Update backend CORS settings
  
  In `backend/server.js`, replace:
  ```javascript
  app.use(cors());
  ```
  
  With:
  ```javascript
  const allowedOrigins = [
    'https://YOUR-FRONTEND-URL.vercel.app',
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

- [ ] **Step 5.2:** Redeploy backend
  ```bash
  cd backend
  vercel --prod
  ```

- [ ] **Step 5.3:** Test CORS
  - [ ] No CORS errors in browser console

---

### Phase 6: Database Setup (Optional, 30 minutes)

⚠️ **Important:** Without a database, data won't persist on Vercel!

#### MongoDB Atlas Setup

- [ ] **Step 6.1:** Create MongoDB Atlas account
  - Website: https://www.mongodb.com/cloud/atlas/register

- [ ] **Step 6.2:** Create free cluster
  - [ ] Cluster created
  - [ ] Region selected

- [ ] **Step 6.3:** Create database user
  - [ ] Username created
  - [ ] Password saved securely
  ```
  Username: _________________________________
  Password: _________________________________ (keep secure!)
  ```

- [ ] **Step 6.4:** Whitelist IP addresses
  - [ ] Added 0.0.0.0/0 for all access

- [ ] **Step 6.5:** Get connection string
  - [ ] Connection string copied
  ```
  mongodb+srv://user:pass@cluster.mongodb.net/...
  ```

- [ ] **Step 6.6:** Add to Vercel environment variables
  - [ ] Go to Vercel → Backend Project → Settings → Environment Variables
  - [ ] Add `MONGODB_URI` with connection string
  - [ ] Add `NODE_ENV` = `production`

- [ ] **Step 6.7:** Install mongoose in backend
  ```bash
  cd backend
  npm install mongoose
  ```

- [ ] **Step 6.8:** Update backend code for MongoDB
  - [ ] Create `config/database.js`
  - [ ] Create models folder
  - [ ] Update routes to use models

- [ ] **Step 6.9:** Test locally with MongoDB
  ```bash
  # Add MONGODB_URI to backend/.env
  npm run dev
  ```

- [ ] **Step 6.10:** Deploy updated backend
  ```bash
  vercel --prod
  ```

- [ ] **Step 6.11:** Test data persistence
  - [ ] Add a product
  - [ ] Refresh page
  - [ ] Product still there? ✓

---

## 🔍 Troubleshooting Checklist

### Backend Issues

- [ ] **404 Not Found**
  - [ ] `vercel.json` file exists in backend folder
  - [ ] Routes in `vercel.json` are correct
  - [ ] Redeployed after adding `vercel.json`

- [ ] **500 Internal Server Error**
  - [ ] Check Vercel logs: `vercel logs`
  - [ ] All dependencies in `package.json`
  - [ ] Environment variables set correctly

- [ ] **CORS Errors**
  - [ ] CORS configured in `server.js`
  - [ ] Frontend URL added to allowed origins
  - [ ] Backend redeployed after CORS changes

### Frontend Issues

- [ ] **Can't connect to backend**
  - [ ] `environment.apiUrl` is correct
  - [ ] Backend URL has `https://` not `http://`
  - [ ] No trailing slash in apiUrl
  - [ ] Services import and use environment

- [ ] **Build fails**
  - [ ] Run `npm install` locally
  - [ ] Run `npm run build` locally
  - [ ] Fix TypeScript errors
  - [ ] Check for missing imports

- [ ] **Page loads but no data**
  - [ ] Check browser console for errors
  - [ ] Check Network tab in DevTools
  - [ ] Verify API endpoints are correct
  - [ ] Test backend directly in browser

---

## 📊 Performance Checklist

- [ ] **Optimize Bundle Size**
  - [ ] Run production build
  - [ ] Check bundle size in dist folder
  - [ ] Use lazy loading for routes (if needed)

- [ ] **Enable Compression**
  - [ ] Vercel enables gzip by default ✓

- [ ] **Image Optimization**
  - [ ] Use appropriate image formats
  - [ ] Compress images
  - [ ] Use CDN for product images

- [ ] **Caching**
  - [ ] Add cache headers to backend responses (optional)

---

## 🔒 Security Checklist

- [ ] **Environment Variables**
  - [ ] No secrets in code
  - [ ] All secrets in Vercel environment variables
  - [ ] `.env` file in `.gitignore`

- [ ] **API Security**
  - [ ] CORS configured correctly
  - [ ] Input validation in backend
  - [ ] SQL injection prevention (if using SQL)
  - [ ] XSS prevention

- [ ] **Authentication**
  - [ ] Passwords not stored in plain text (consider bcrypt)
  - [ ] JWT tokens (if implementing)
  - [ ] Secure session handling

---

## 📱 Post-Deployment Checklist

- [ ] **Documentation**
  - [ ] Update README with live URLs
  - [ ] Document API endpoints
  - [ ] Add deployment notes

- [ ] **Monitoring**
  - [ ] Check Vercel analytics
  - [ ] Monitor error logs
  - [ ] Set up alerts (optional)

- [ ] **Sharing**
  - [ ] Share URLs with team/stakeholders
  - [ ] Test on different devices
  - [ ] Test on different browsers

- [ ] **Backup**
  - [ ] Code pushed to GitHub
  - [ ] Database backed up (if using one)
  - [ ] Environment variables documented securely

---

## 🎉 Deployment Complete!

### Your Live URLs

**Frontend:** `https://_________________________________.vercel.app`

**Backend:** `https://_________________________________.vercel.app`

**Test Credentials:**
- Email: `user@skystore.com`
- Password: `user`

**Admin Credentials:**
- Email: `admin@skystore.com`
- Password: `admin`

---

## 📞 Need Help?

- **Vercel Status:** https://vercel-status.com
- **Vercel Docs:** https://vercel.com/docs
- **Vercel Support:** https://vercel.com/support
- **MongoDB Docs:** https://docs.mongodb.com

---

## 📚 Documentation Files Reference

- `VERCEL_QUICK_DEPLOY.md` - Quick deployment steps
- `DEPLOYMENT_COMPLETE_GUIDE.md` - Comprehensive guide
- `backend/VERCEL_DEPLOYMENT.md` - Backend-specific guide
- `SETUP_GUIDE.md` - Local setup guide
- `BACKEND_COMPARISON.md` - JSON Server vs Node.js

---

**Deployment Date:** `_________________________________`

**Deployed By:** `_________________________________`

**Notes:**
```
_______________________________________________________________
_______________________________________________________________
_______________________________________________________________
```

---

### Next Steps After Deployment

1. [ ] Add custom domain (optional)
2. [ ] Set up monitoring and analytics
3. [ ] Implement payment gateway (Stripe, PayPal)
4. [ ] Add email notifications
5. [ ] Implement real authentication (JWT)
6. [ ] Add more features
7. [ ] Optimize performance
8. [ ] Get feedback from users

---

**Congratulations on your deployment! 🎉🚀**
