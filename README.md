# SR Walton E-Commerce

SR Walton E-Commerce is a modern web application built with the MERN stack (MongoDB, Express.js, React.js, and Node.js). It brings product browsing, customer accounts, a shopping cart and wishlist, Cash on Delivery checkout, order management, and a centralized super-admin dashboard into one responsive storefront for a single retail business.

## Business model

The SR Walton store operates one shared catalogue and one order operation. The super admin has access to all store-management capabilities, while authorized admins support day-to-day operations through the same protected administration workspace. Every product, promotion, and order belongs to the store.

## Technology stack

| Layer | Technologies | Responsibility |
| --- | --- | --- |
| Storefront | React 19, Vite 8, React Router 7, Redux Toolkit, Tailwind CSS 4, Axios | Responsive customer experience and admin interface |
| API | Node.js 20+, Express 5, REST, Zod | Versioned business API and request validation |
| Data | MongoDB, Mongoose 9 | Catalogue, accounts, carts, orders, and operational records |
| Authentication and security | JWT access/refresh tokens in HttpOnly cookies, bcryptjs, Helmet, CORS, rate limiting | Session security, password hashing, and protected operations |
| Integrations | Cloudinary, Nodemailer, Stripe, courier service adapter | Optional media, email, payment, and delivery integrations; provider setup is required before production use |
| Locale | Bangladesh addresses, BDT, Asia/Dhaka for local development | Store currency and delivery context |

## Core capabilities

- Product catalogue with category navigation, search, product options, images, specifications, stock, and pricing.
- Customer registration and sign-in, profile and saved addresses, wishlist, cart, order history, and eligible product reviews.
- COD checkout with server-calculated totals, coupon validation, stock checks, delivery fee calculation, and purchase-time order snapshots.
- Admin workspace for products, categories, stock, orders, customers, reviews, coupons, dashboard metrics, inventory movements, and audit logs.
- Role-protected administrative API routes and customer ownership checks.

## Run locally on Windows

Requirements: Node.js 20 or newer and a reachable MongoDB instance. MongoDB Community Server or MongoDB Atlas can be used.

### 1. Configure and start the API

```powershell
cd backend
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm install
```

Edit `backend/.env`. Set `MONGODB_URI`, unique random `JWT_SECRET` and `JWT_REFRESH_SECRET` values, and the initial `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` (at least 12 characters for the seeded administrator).

```powershell
npm run seed:demo
npm run dev
```

The demo seed creates sample categories and clearly identified sample products, and creates the configured initial admin account when credentials are provided. It can be rerun for these sample records and does not delete existing customer or product data. The API listens on `http://localhost:5000`; health and database status are available at `http://localhost:5000/api/v1/health`. Use `npm start` to run without the development watcher.

### 2. Start the storefront

Open a second terminal:

```powershell
cd frontend
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm install
npm run dev
```

Open the Vite URL, usually `http://localhost:5173`. If PowerShell blocks `npm.ps1`, use a Command Prompt terminal or configure the terminal to use `cmd.exe`.

## Application routes

| Page | Route |
| --- | --- |
| Storefront | `/` |
| Product catalogue | `/products` |
| Customer sign-in and registration | `/login`, `/register` |
| Customer profile and saved addresses | `/profile` |
| Customer orders and tracking | `/orders` |
| Admin sign-in | `/admin/login` |
| Admin dashboard | `/admin` |

Public registration creates customer accounts only. Create the initial privileged account through the environment configuration and seed command. Administrative endpoints independently enforce the account role.

## Development commands

Run each command from its listed project folder.

| Folder | Command | Purpose |
| --- | --- | --- |
| `frontend` | `npm run dev` | Start the Vite development server |
| `frontend` | `npm run build` | Build the storefront for production |
| `frontend` | `npm run lint` | Lint the frontend |
| `backend` | `npm run dev` | Start the API with nodemon |
| `backend` | `npm start` | Start the API directly |
| `backend` | `npm run lint` | Lint the API |
| `backend` | `npm test` | Run backend automated tests |
| `backend` | `npm run seed:demo` | Seed demo catalogue data and configured admin |
| `backend` | `npm run check:demo` | Check seeded demo data |

## API and configuration

The REST API is versioned under `/api/v1`. Main route groups include `/auth`, `/products`, `/categories`, `/cart`, `/orders`, `/wishlist`, `/profile`, `/newsletter`, and protected `/admin` endpoints. Responses follow `{ success, message?, data }`.

The backend environment example documents the database, JWT, admin bootstrap, delivery fees, and optional integration settings. The frontend environment example sets the API base URL. Keep `.env` files private; never commit database credentials, passwords, JWT secrets, storage keys, or payment credentials.

## Operational notes

- Cash on Delivery is the only enabled checkout method. Payment model values for Stripe, SSLCommerz, bKash, and Nagad do not indicate a production-ready gateway. Enable a provider only after configuration, server-side verification, and webhook handling are implemented and verified.
- Seeded product names, descriptions, prices, model labels, and images are demonstration content. Replace them with approved catalogue information and authorized brand assets before launch.
- Delivery fees are configurable through environment variables. Confirm delivery coverage, charges, return policy, production domain, and operational contact details before deployment.
- Email/SMS delivery, courier integrations, password reset and email verification delivery, payment gateway checkout, and expanded storefront content settings require additional configuration or implementation.

## Project documentation

- [Software Requirements Specification](docs/sr_walton_ecommerce_srs.docx)
- [Entity Relationship Diagram and Data Model](docs/sr_walton_ecommerce_erd.docx)
