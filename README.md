# 🛍️ SkyStore - Angular E-Commerce Application

A modern, full-featured e-commerce application built with Angular 21, featuring a complete shopping experience with cart, checkout, favorites, and admin dashboard.

## ✨ Features

- 🛒 **Shopping Cart** - Add, update, remove items with real-time totals
- ❤️ **Favorites/Wishlist** - Save products for later
- 📦 **Order Management** - Complete checkout flow and order history
- 👨‍💼 **Admin Dashboard** - Full CRUD operations for products
- 🔐 **Authentication** - User and admin roles
- 📱 **Responsive Design** - Works on all devices
- 💾 **Data Persistence** - Uses browser localStorage (no backend required!)
- 🎨 **Modern UI** - Clean, professional design

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm (comes with Node.js)

### Installation & Running

```bash
# 1. Navigate to project folder
cd e-commerce-by-angular-main

# 2. Install dependencies
npm install

# 3. Start the application
npm start
```

Open your browser to **http://localhost:4200** 🎉

**That's it!** No backend server needed. The app works with mock data stored in your browser.

---

## 🔐 Test Credentials

### Regular User
- **Email:** user@skystore.com
- **Password:** user

### Admin User  
- **Email:** admin@skystore.com
- **Password:** admin

---

## 📚 Documentation

### Getting Started:
- **[START_HERE.md](START_HERE.md)** - 👈 **BEGIN HERE!** Quickest way to run the app
- **[README_MOCK_DATA.md](README_MOCK_DATA.md)** - How mock data system works
- **[QUICK_START.md](QUICK_START.md)** - Detailed local setup guide

### Deployment (When Ready):
- **[VERCEL_QUICK_DEPLOY.md](VERCEL_QUICK_DEPLOY.md)** - Deploy both frontend & backend to Vercel
- **[DEPLOYMENT_COMPLETE_GUIDE.md](DEPLOYMENT_COMPLETE_GUIDE.md)** - Comprehensive deployment guide
- **[DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)** - Track deployment progress
- **[backend/README.md](backend/README.md)** - Backend API documentation

### Additional Resources:
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup instructions
- **[BACKEND_COMPARISON.md](BACKEND_COMPARISON.md)** - JSON Server vs Node.js comparison

---

## 🏗️ Project Structure

```
e-commerce-by-angular-main/
├── src/
│   ├── app/                      # Main app module & routing
│   ├── components/               # All Angular components
│   │   ├── home/                # Landing page
│   │   ├── products/            # Product listing & details
│   │   ├── log-in/              # Authentication
│   │   ├── checkout/            # Shopping cart
│   │   ├── orders/              # Order history
│   │   ├── favorites/           # Wishlist
│   │   └── admin-dashboard/     # Product management
│   ├── services/                # Angular services
│   │   ├── mock-data.service.ts # Mock data provider
│   │   ├── product.ts           # Product service
│   │   ├── user.service.ts      # User & auth service
│   │   ├── cart.service.ts      # Shopping cart logic
│   │   └── toast.service.ts     # Notifications
│   └── environments/            # Environment configs
│
├── backend/                     # Node.js Express API (optional)
│   ├── server.js               # Express server
│   ├── data/                   # Database directory
│   └── vercel.json            # Vercel deployment config
│
└── Documentation files         # All the README guides
```

---

## 🎯 Available Routes

| Route | Description | Auth Required |
|-------|-------------|---------------|
| `/` | Home page | No |
| `/products` | Product catalog | No |
| `/products/:id` | Product details | No |
| `/login` | User login | No |
| `/register` | User registration | No |
| `/cart` | Shopping cart | No |
| `/checkout` | Checkout page | Yes |
| `/orders` | Order history | Yes |
| `/favorites` | Saved products | Yes |
| `/admin` | Admin dashboard | Admin only |
| `/products/add` | Add new product | Admin only |
| `/products/edit/:id` | Edit product | Admin only |

---

## 🛠️ Current Setup: Mock Data Mode

The app currently runs **without a backend server** using a mock data service:

### ✅ Advantages:
- Zero configuration
- Works offline
- Fast development
- Easy testing
- Browser-based storage

### 📊 How It Works:
```
Angular App → MockDataService → Browser localStorage
```

Data persists between sessions and includes:
- 8 sample products
- 3 test users (1 admin, 2 regular)
- 2 sample orders
- Favorites functionality

---

## 🔄 Migrating to Real Backend

When you're ready for production, a complete Node.js backend is included!

### Backend Features:
- ✅ Express.js REST API
- ✅ Full CRUD operations
- ✅ Authentication endpoints
- ✅ CORS enabled
- ✅ Vercel deployment ready
- ✅ Easy to connect to MongoDB/PostgreSQL

### Migration Steps:

**Option 1: Local Development**
```bash
# 1. Start backend
cd backend
npm install
npm run dev

# 2. Update services to use HTTP (see docs)
# 3. Start frontend
npm start
```

**Option 2: Deploy to Vercel**
- Follow **VERCEL_QUICK_DEPLOY.md** for step-by-step instructions
- Backend and frontend can be deployed separately
- Free hosting on Vercel

---

## 📦 Technologies Used

### Frontend:
- **Angular 21** - Framework
- **TypeScript 5.9** - Language
- **RxJS 7.8** - Reactive programming
- **Angular Signals** - State management
- **Vitest** - Testing

### Backend (Optional):
- **Node.js** - Runtime
- **Express 4** - Web framework
- **CORS** - Cross-origin support
- **JSON Storage** - File-based database (can migrate to MongoDB/PostgreSQL)

---

## 🎨 Features in Detail

### Shopping Experience
- Browse products by category
- Search and filter
- Product details with images
- Add to cart with quantity selection
- Real-time cart totals
- Complete checkout flow

### User Features
- Login & registration
- User profile
- Order history with details
- Favorites/wishlist
- Persistent sessions

### Admin Features
- Product inventory management
- Add new products
- Edit existing products
- Delete products
- View statistics
- Category management

---

## 🧪 Testing

Run unit tests:
```bash
ng test
```

Build for production:
```bash
ng build
```

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)
- Free hosting
- Automatic deployments
- CDN included
- See **VERCEL_QUICK_DEPLOY.md**

### Option 2: Netlify
- Similar to Vercel
- Great for Angular apps
- Free tier available

### Option 3: Traditional Hosting
- Build: `npm run build`
- Deploy `dist/` folder to any static host

---

## 🔧 Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Generate component
ng generate component component-name

# Generate service
ng generate service service-name
```

---

## 🐛 Troubleshooting

### App won't start
```bash
npm install --force
npm start
```

### Port already in use
```bash
npm start -- --port 4300
```

### No products showing
Clear browser data:
```javascript
// In browser console (F12)
localStorage.clear();
location.reload();
```

### More help
Check **README_MOCK_DATA.md** troubleshooting section

---

## 📞 Support & Documentation

- **Quick Start:** [START_HERE.md](START_HERE.md)
- **Mock Data Info:** [README_MOCK_DATA.md](README_MOCK_DATA.md)
- **Deployment:** [VERCEL_QUICK_DEPLOY.md](VERCEL_QUICK_DEPLOY.md)
- **Angular Docs:** https://angular.dev
- **Vercel Docs:** https://vercel.com/docs

---

## 🎯 Roadmap

### Current (v1.0):
- ✅ Complete e-commerce functionality
- ✅ Mock data mode for development
- ✅ Admin dashboard
- ✅ Node.js backend prepared
- ✅ Vercel deployment ready

### Future Enhancements:
- 🔄 Real database integration (MongoDB/PostgreSQL)
- 🔄 JWT authentication
- 🔄 Payment gateway integration (Stripe/PayPal)
- 🔄 Email notifications
- 🔄 Product reviews and ratings
- 🔄 Search functionality
- 🔄 Image upload for products

---

## 📝 License

This project is open source and available for educational purposes.

---

## 🙏 Acknowledgments

- Built with Angular 21
- Generated using Angular CLI
- Mock data for seamless development
- Ready for production deployment

---

## 🚀 Getting Started

**New to this project?** Start here:

1. Read **[START_HERE.md](START_HERE.md)** 👈 **Best starting point!**
2. Run `npm install && npm start`
3. Open http://localhost:4200
4. Login with test credentials
5. Explore all features

**Ready to deploy?** Check out **[VERCEL_QUICK_DEPLOY.md](VERCEL_QUICK_DEPLOY.md)**

---

**Happy Coding!** 🎉✨

For questions or issues, check the documentation files in this folder.

