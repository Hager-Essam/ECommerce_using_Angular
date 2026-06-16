# E-Commerce Backend API

Node.js + Express backend for the e-commerce application.

## Features

- RESTful API endpoints
- CORS enabled for Angular frontend
- JSON file-based database
- User authentication endpoints
- Product management
- Order management
- Favorites management

## Installation

```bash
cd backend
npm install
```

## Running the Server

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create new user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Products
- `GET /products` - Get all products (supports query params: category, minPrice, maxPrice)
- `GET /products/:id` - Get product by ID
- `POST /products` - Create new product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

### Orders
- `GET /orders` - Get all orders (supports query param: userId)
- `GET /orders/:id` - Get order by ID
- `POST /orders` - Create new order
- `PUT /orders/:id` - Update order
- `DELETE /orders/:id` - Delete order

### Favorites
- `GET /favorites` - Get all favorites (supports query param: userId)
- `GET /favorites/:id` - Get favorite by ID
- `POST /favorites` - Add to favorites
- `DELETE /favorites/:id` - Remove from favorites

### Authentication
- `POST /auth/login` - User login
  ```json
  {
    "email": "user@skystore.com",
    "password": "user"
  }
  ```
- `POST /auth/register` - User registration

### Health Check
- `GET /health` - Check server status
- `GET /` - API information

## Environment Variables

Create a `.env` file in the backend directory:

```
PORT=3000
NODE_ENV=development
```

## Test Credentials

### Admin
- Email: admin@skystore.com
- Password: admin

### User
- Email: user@skystore.com
- Password: user

## Database

The database is stored in `data/db.json`. The server reads and writes to this file for all operations.

## CORS

CORS is enabled for all origins. In production, configure it to accept requests only from your frontend domain.
