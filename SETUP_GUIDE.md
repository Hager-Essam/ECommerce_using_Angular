# E-Commerce Project Setup Guide

This guide will help you set up and run the e-commerce application with the Node.js backend.

## Prerequisites

- Node.js (v16 or higher)
- npm (comes with Node.js)

## Option 1: Quick Start with JSON Server (Current Setup)

If you want to quickly test the app with the mock server:

### 1. Install Dependencies
```bash
cd e-commerce-by-angular-main
npm install
```

### 2. Install json-server globally
```bash
npm install -g json-server
```

### 3. Start Backend (Terminal 1)
```bash
json-server --watch db.json --port 3000
```

### 4. Start Frontend (Terminal 2)
```bash
npm start
```

Visit `http://localhost:4200` in your browser.

---

## Option 2: Node.js Backend (Recommended)

### 1. Install Frontend Dependencies
```bash
cd e-commerce-by-angular-main
npm install
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Start Backend Server (Terminal 1)
```bash
# From backend directory
npm run dev
```
Server runs at `http://localhost:3000`

### 4. Start Angular Frontend (Terminal 2)
```bash
# From e-commerce-by-angular-main directory
npm start
```
Frontend runs at `http://localhost:4200`

---

## Test Credentials

### Admin Account
- **Email:** admin@skystore.com
- **Password:** admin

### User Account
- **Email:** user@skystore.com
- **Password:** user

---

## API Endpoints

Once the backend is running, you can access:

- **API Root:** http://localhost:3000/
- **Products:** http://localhost:3000/products
- **Users:** http://localhost:3000/users
- **Orders:** http://localhost:3000/orders
- **Favorites:** http://localhost:3000/favorites
- **Health Check:** http://localhost:3000/health

---

## Project Structure

```
e-commerce-by-angular-main/
├── backend/                  # Node.js backend
│   ├── data/                # Database directory
│   │   └── db.json         # JSON database
│   ├── server.js           # Express server
│   ├── package.json        # Backend dependencies
│   ├── .env               # Environment variables
│   └── README.md          # Backend documentation
│
├── src/                    # Angular source files
│   ├── app/               # App module and routing
│   └── components/        # Angular components
│
├── db.json                # Original database (for json-server)
├── package.json           # Frontend dependencies
└── angular.json           # Angular configuration
```

---

## Development Tips

### Backend Development
- The backend uses **nodemon** in dev mode, so it auto-restarts on file changes
- All data is stored in `backend/data/db.json`
- Check `backend/README.md` for detailed API documentation

### Frontend Development
- Angular CLI provides hot reload
- The app automatically refreshes when you modify source files
- Configuration is in `angular.json`

### Making API Calls from Angular
Make sure your Angular services point to `http://localhost:3000` for the backend API.

Example service:
```typescript
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:3000/products';

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get(this.apiUrl);
  }
}
```

---

## Troubleshooting

### Port Already in Use
If port 3000 or 4200 is already in use:
- Change backend port in `backend/.env`
- Change frontend port: `ng serve --port 4300`

### CORS Issues
If you face CORS errors, ensure the backend CORS middleware is properly configured in `server.js`.

### Database Not Found
Make sure `backend/data/db.json` exists. If not, copy from root:
```bash
copy db.json backend\data\db.json
```

---

## Next Steps

1. ✅ Set up the Node.js backend
2. ✅ Connect Angular frontend to the new API
3. 🔄 Add JWT authentication (optional)
4. 🔄 Add database (MongoDB, PostgreSQL, etc.)
5. 🔄 Deploy to production

---

## Support

For issues or questions:
- Check the `backend/README.md` for API documentation
- Review Angular documentation at https://angular.dev
- Check Express documentation at https://expressjs.com

Happy coding! 🚀
