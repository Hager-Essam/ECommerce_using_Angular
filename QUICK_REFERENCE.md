# ⚡ Quick Reference Card

## 🚀 One-Line Start
```bash
npm install && npm start
```
Then open: **http://localhost:4200**

---

## 🔐 Login Credentials

| Role | Email | Password |
|------|-------|----------|
| User | user@skystore.com | user |
| Admin | admin@skystore.com | admin |

---

## 📝 Common Commands

```bash
# Start app
npm start

# Install dependencies
npm install

# Build for production
npm run build

# Run tests
npm test

# Clear data (in browser console)
localStorage.clear(); location.reload();
```

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `START_HERE.md` | Begin here |
| `README_MOCK_DATA.md` | Mock data info |
| `src/services/mock-data.service.ts` | Data source |
| `backend/server.js` | API server |
| `package.json` | Dependencies |

---

## 🌐 Routes

| URL | Description | Auth |
|-----|-------------|------|
| `/` | Home | No |
| `/products` | Catalog | No |
| `/login` | Login | No |
| `/cart` | Cart | No |
| `/orders` | Orders | Yes |
| `/favorites` | Wishlist | Yes |
| `/admin` | Dashboard | Admin |

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| Won't start | `npm install --force` |
| Port in use | `npm start -- --port 4300` |
| No products | `localStorage.clear()` in console |
| Login fails | Use exact credentials above |

---

## 📚 Documentation Quick Links

- **Getting Started:** START_HERE.md
- **Mock Data:** README_MOCK_DATA.md
- **Deploy:** VERCEL_QUICK_DEPLOY.md
- **Full Guide:** DEPLOYMENT_COMPLETE_GUIDE.md
- **API Docs:** backend/README.md

---

## 🎯 Features Checklist

- [x] Browse products
- [x] Shopping cart
- [x] Checkout
- [x] User authentication
- [x] Order history
- [x] Favorites
- [x] Admin CRUD
- [x] Data persistence

---

## 🔄 Deployment Quick Steps

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy backend
cd backend && vercel --prod

# 3. Update frontend
# Edit src/environments/environment.ts

# 4. Deploy frontend
cd .. && vercel --prod
```

---

## 💡 Pro Tips

- Mock data is in `src/services/mock-data.service.ts`
- Data persists in browser localStorage
- Each browser has separate data
- Clear cache to reset
- Backend is optional for development

---

## 📞 Need Help?

1. Check START_HERE.md
2. Check README_MOCK_DATA.md
3. Check browser console (F12)
4. Check PROJECT_STATUS.md

---

**Current Mode:** Mock Data (No Backend)  
**Status:** ✅ Ready to Use  
**Time to Run:** < 2 minutes  

**Just run `npm start` and go!** 🚀
