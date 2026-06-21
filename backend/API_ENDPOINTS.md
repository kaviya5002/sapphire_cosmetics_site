# MERN Backend API Endpoints

## Authentication Routes (`/api/auth`)

### User Authentication
- `POST /api/auth/register` - Register new user (role: "user")
- `POST /api/auth/login` - Login user (rejects admin accounts)

### Admin Authentication  
- `POST /api/admin/signup` - Register new admin (role: "admin")
- `POST /api/admin/login` - Login admin (rejects user accounts)

## Product Routes (`/api/products`)

### Public Routes
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product by ID

### Admin Only Routes (require JWT + admin role)
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

## Order Routes (`/api/orders`)

### User Routes (require JWT)
- `POST /api/orders/buy-now` - Buy single product immediately
- `POST /api/orders` - Create order from cart (with validation)
- `GET /api/orders/my` - Get user's own orders

### Admin Routes (require JWT + admin role)
- `GET /api/orders` - Get all orders
- `PUT /api/orders/:id` - Update order status

## Request/Response Examples

### User Registration
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com", 
  "password": "password123"
}
```

### Admin Login Response
```json
{
  "token": "jwt_token_here",
  "admin": {
    "id": "admin_id",
    "name": "Admin Name",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

### Create Product (Admin)
```json
POST /api/products
Headers: { "Authorization": "Bearer jwt_token" }
{
  "name": "Product Name",
  "description": "Product description",
  "price": 999,
  "category": "lipstick",
  "image": "https://image-url.com",
  "stock": 50
}
```

### Buy Now
```json
POST /api/orders/buy-now
Headers: { "Authorization": "Bearer jwt_token" }
{
  "productId": "product_id_here",
  "quantity": 2
}
```

### Create Order from Cart
```json
POST /api/orders
Headers: { "Authorization": "Bearer jwt_token" }
{
  "products": [
    {
      "product": "product_id_1",
      "quantity": 2
    },
    {
      "product": "product_id_2", 
      "quantity": 1
    }
  ],
  "totalAmount": 2500
}
```

## Authentication Headers
All protected routes require:
```
Authorization: Bearer <jwt_token>
```

## Error Responses
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

## Database Models

### User Schema
- name (String, required)
- email (String, required, unique)
- password (String, required, hashed)
- role (String, enum: ["user", "admin"], default: "user")
- timestamps

### Product Schema  
- name (String, required)
- description (String, required)
- price (Number, required, min: 0)
- category (String, required)
- image (String, required)
- stock (Number, required, min: 0, default: 0)
- createdBy (ObjectId, ref: "User", required)
- timestamps

### Order Schema
- user (ObjectId, ref: "User", required)
- products (Array of {product: ObjectId, quantity: Number})
- totalAmount (Number, required, min: 0)
- status (String, enum: ["pending", "shipped", "delivered"], default: "pending")
- timestamps

## Setup Instructions

1. Install dependencies: `npm install`
2. Create `.env` file with:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```
3. Seed products: `npm run seed:products`
4. Start server: `npm run dev`

## Features Implemented

✅ Complete User & Admin Authentication
✅ Role-based Access Control  
✅ Product CRUD Operations
✅ Order Management System
✅ Cart Validation Logic
✅ Buy Now Functionality
✅ Product Seeder (25 cosmetic products)
✅ JWT Authentication & Authorization
✅ MongoDB Integration
✅ Error Handling & Validation
✅ ES Modules Support