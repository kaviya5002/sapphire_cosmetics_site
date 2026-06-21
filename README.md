# Sapphire Cosmetics

A full-stack e-commerce web application for a premium cosmetics brand. Customers can browse and purchase beauty products, while admins manage the store through a dedicated dashboard.

---

## Project Structure

```
sapphirecosmetics/
├── reactcos/        # Main frontend (React + Vite) — active UI
├── backend/         # REST API server (Node.js + Express + MongoDB)
└── frontend/        # Legacy Create React App frontend (replaced by reactcos)
```

---

## Tech Stack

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

## Project Screenshots

### Home Page

The landing page provides an engaging shopping experience with featured products, promotional banners, category highlights, and easy navigation for customers.
<img width="1887" height="863" alt="Screenshot 2026-06-21 130455" src="https://github.com/user-attachments/assets/324caf9e-4545-44b1-82ea-c158e73e6792" />

---

### Product Page

A comprehensive product catalog that allows users to browse cosmetics, view product details, check pricing, and explore available collections.

<img width="1882" height="862" alt="Screenshot 2026-06-21 130510" src="https://github.com/user-attachments/assets/f0ef5867-31b8-451c-b1d8-f033e5d68d1c" />

---

### Purchase Page

A streamlined checkout experience where customers can review selected items, manage quantities, provide delivery information, and complete purchases securely.

<img width="1095" height="867" alt="Screenshot 2026-06-21 130549" src="https://github.com/user-attachments/assets/84aa48b5-d1cb-4722-9a3f-2928f83c922e" />

---

### Admin Dashboard

A centralized dashboard providing administrators with key business insights, sales statistics, order summaries, and platform performance metrics.

<img width="1251" height="862" alt="Screenshot 2026-06-21 130649" src="https://github.com/user-attachments/assets/152e6d88-d2b6-42b3-9107-2bda64596df5" />

---

### User Management

An administrative module for managing customer accounts, monitoring user activity, updating user information, and maintaining platform security.

<img width="1267" height="747" alt="Screenshot 2026-06-21 130706" src="https://github.com/user-attachments/assets/459c0662-c5ee-4167-bf66-d209647f8d2e" />

---

### Product Management

A dedicated management interface that enables administrators to add, update, delete, and organize products while maintaining inventory efficiently.

<img width="1262" height="866" alt="Screenshot 2026-06-21 130718" src="https://github.com/user-attachments/assets/3b746934-ff43-4d34-a3fd-9a5fc91f5beb" />

---

## Features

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

##  API Endpoints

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

## Data Models

**User** — name, email, password (hashed), role (`user` / `admin`), timestamps

**Product** — name, description, price, category, image, stock, createdBy, timestamps

**Order** — user ref, products (with quantity), totalAmount, status (`pending` / `processing` / `shipped` / `delivered` / `cancelled`), timestamps

---

## Getting Started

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

## Environment Variables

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
