# SAB CHEMICALS — Siddiqui & Brothers Chemicals

A production-ready full-stack web application built for **SAB CHEMICALS** (parent enterprise **Siddiqui & Brothers Chemicals**), specializing in industrial, commercial, and household janitorial cleaning products.

---

## 🌟 Key Features

- **Corporate Brand Identity**: Built with Navy Blue (`#0B192C`), Red (`#DC2626`), and White (`#FFFFFF`) palette, custom vector emblem logo, and clean typography.
- **7 Complete Pages**:
  1. **Home**: Hero banner, corporate badges, featured products, bulk B2B supply callout, client reviews.
  2. **Products**: Real-time product search, category filter tabs, size variant quick-selectors.
  3. **Product Details**: Size variant selector (e.g. 250 ML / 500 ML / 750 ML / 1000 ML), dynamic unit price calculation, usage & chemical safety guidelines.
  4. **About Us**: Corporate background of Siddiqui & Brothers Chemicals, ISO safety standards, and wholesale manufacturing capabilities.
  5. **Contact**: Interactive inquiry form, address details, interactive map representation, operating hours, direct WhatsApp link.
  6. **Order Request**: Multi-item cart builder, quantity adjusters, customer details form, dual submission (PostgreSQL database persistence + pre-formatted WhatsApp message trigger).
  7. **Admin Dashboard**: JWT-authenticated portal with analytics metrics, Product CRUD with size variants, and Order Status management (`Pending`, `Processing`, `Completed`, `Cancelled`).

- **Multi-Variant Product Pricing Matrix**:
  - **Harpic**: 250 ML (Rs. 150), 500 ML (Rs. 250), 750 ML (Rs. 550), 1000 ML (Rs. 700)
  - **Washroom Cleaner**: 250 ML (Rs. 175), 500 ML (Rs. 400)
  - **Sweep**: 600 ML (Rs. 80), 1000 ML (Rs. 120)
  - **Phynyle**: 3 Liter (Rs. 180)
  - **Glass Cleaner**: 500 ML (Rs. 250)
  - **Bleach**: 250 ML (Rs. 250), 500 ML (Rs. 350)
  - **Hand Wash**: 500 ML (Rs. 250)
  - **Dishwash**: 500 ML (Rs. 200)
  - **Surface Cleaner**: 500 ML (Rs. 350), 1 Liter (Rs. 700)
  - **Furniture Polish**: 300 ML (Rs. 300)
  - **Insect Killer**: 400 ML (Rs. 300)

---

## 🛠️ Technology Stack

- **Frontend**: React, Vite, Lucide Icons, Custom CSS Design Engine
- **Backend**: Node.js, Express REST API, JWT Authentication, Bcrypt Password Hashing
- **Database**: PostgreSQL (with automatic relational schema & seed scripts)

---

## ⚙️ Environment Variables

Copy `.env.example` to `.env` in the root folder:

```bash
cp .env.example .env
```

```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/sab_chemicals
JWT_SECRET=sab_chemical_super_secret_jwt_key_2026
WHATSAPP_PHONE=923001234567
```

---

## 🗄️ Database Setup (PostgreSQL)

1. Create a PostgreSQL database named `sab_chemicals`:
   ```sql
   CREATE DATABASE sab_chemicals;
   ```
2. Run the PostgreSQL schema migration:
   ```bash
   psql -U postgres -d sab_chemicals -f server/database/schema.sql
   ```
3. The server automatically seeds the default admin user and 11 product lines with variants upon first boot!

Default Admin Credentials:
- **Email**: `admin@sabchemicals.com`
- **Password**: `adminpassword123`

---

## 🚀 Local Setup & Development

### 1. Install Dependencies
```bash
# Install Server Dependencies
cd server
npm install

# Install Client Dependencies
cd ../client
npm install
```

### 2. Run Backend API Server
```bash
cd server
npm run dev
# Running on http://localhost:5000
```

### 3. Run Frontend Development App
```bash
cd client
npm run dev
# Running on http://localhost:3000
```

---

## 📦 Production Build & Deployment

### 1. Build Client Bundle
```bash
cd client
npm run build
```
This builds static assets into `client/dist`.

### 2. Run Full-Stack Production Server
```bash
NODE_ENV=production PORT=5000 node server/index.js
```

### 3. Deploying to Cloud Hosts (Render / Railway / Supabase / Heroku)
- Set Environment Variables on host platform (`DATABASE_URL`, `JWT_SECRET`, `WHATSAPP_PHONE`).
- Deploy `server/` directory as the Node web service.
- The server serves both API endpoints `/api/*` and production client static bundle automatically!

---

## 🛡️ Security Best Practices

- Admin routes are protected with JWT header verification (`Authorization: Bearer <token>`).
- Passwords are hashed using `bcrypt` (10 rounds).
- Database queries use parameterization to protect against SQL Injection.
- `.env` file is excluded from git via `.gitignore`.
