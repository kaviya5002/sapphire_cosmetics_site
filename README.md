# 💎 Sapphire Cosmetics

A full-stack e-commerce web application for a premium cosmetics brand. Customers can browse and purchase beauty products, while admins manage the store through a dedicated dashboard.

---

## 🗂️ Project Structure

```
sapphirecosmetics/
├── reactcos/        # Main frontend (React + Vite) — active UI
├── backend/         # REST API server (Node.js + Express + MongoDB)
└── frontend/        # Legacy Create React App frontend (replaced by reactcos)
```

---

## 🛠️ Tech Stack

### Frontend (`reactcos`)
- React 19 + Vite
- React Router DOM v7
- Axios
- Custom CSS (no UI framework)

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT (jsonwebtoken) — authentication
- bcryptjs — password hashing
- dotenv — environment config

---

## ✨ Features

### Customer Side
- JWT-based login & registration
- Protected routes (redirects to login if unauthenticated)
- **Home Page**
  - Auto-sliding hero carousel
  - Featured products section
  - Category browser (Face, Eyes, Lips, Skincare)
  - Beauty tips & trends section
  - Brand stats (500K+ customers, 200+ products, 50+ countries)
  - Customer testimonials carousel
  - Newsletter signup
  - Blog posts section
- **Products Page**
  - Live fetch from backend API
  - Filter by category
  - Sort by name, price (low/high), rating
  - Search by product name, brand, or category
  - Add to cart with quantity selector
  - Buy Now (direct to checkout)
- **Shopping Cart**
  - Persistent via localStorage
  - Syncs with backend (removes unavailable items, updates prices)
  - Live cart count in navbar
- **Checkout**
  - Supports cart and Buy Now flows
  - Delivery info form (name, email, phone, address, city, pincode)
  - Cash on Delivery (COD) payment
  - Places order via API
- Order success page
- About, Contact, Privacy pages

### Admin Side
- Admin-only protected routes
- **Dashboard** with stats: total users, products, orders, low stock alerts
- Recent user signups & recent orders lists
- Low stock product alerts
- Manage Users, Products, and Orders
- Role-based navbar (admin vs customer views)

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/products` | Get all products |
| POST | `/api/products` | Create product (admin) |
| PUT | `/api/products/:id` | Update product (admin) |
| DELETE | `/api/products/:id` | Delete product (admin) |
| POST | `/api/orders` | Place an order |
| GET | `/api/orders` | Get all orders (admin) |
| GET | `/api/admin/dashboard` | Get dashboard stats |
| GET | `/api/admin/users` | Get all users (admin) |

---

## 🗄️ Data Models

**User** — name, email, password (hashed), role (`user` / `admin`), timestamps

**Product** — name, description, price, category, image, stock, createdBy, timestamps

**Order** — user ref, products (with quantity), totalAmount, status (`pending` / `processing` / `shipped` / `delivered` / `cancelled`), timestamps

---

## 🚀 Getting Started

### Prerequisites
- Node.js
- MongoDB (Atlas or local)

### Backend
```bash
cd backend
npm install
cp .env.example .env   # fill in MONGO_URI and JWT_SECRET
npm run dev            # runs on http://localhost:5000
```

### Frontend
```bash
cd reactcos
npm install
npm run dev            # runs on http://localhost:5173
```

> Or use the `start-sapphire.bat` / `start-all.bat` scripts in the root to start both together.

---

## 🔐 Environment Variables

Create a `.env` file inside the `backend/` folder:

```env
MONGO_URI=<your_mongodb_connection_string>
JWT_SECRET=<your_jwt_secret>
PORT=5000
```

---

## 🌱 Seeding Products

To populate the database with sample products:

```bash
cd backend
npm run seed
```

---

## 📝 Notes

- `reactcos/` is the active frontend. `frontend/` is an older CRA version and is not in use.
- The API service in `reactcos/src/services/api.js` has a `USE_MOCK` flag — set it to `false` to connect to the real backend.
- All routes except `/login` are protected and require authentication.
- Admin users have a separate navbar and access to the admin dashboard.
