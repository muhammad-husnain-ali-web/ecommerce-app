# E-Commerce App

## Overview

A modern, full‑stack e‑commerce application built with **Next.js 15**, **React 19**, **Redux Toolkit**, **MongoDB**, and **Stripe**. The app provides product browsing, shopping cart, checkout, user authentication, order management, and admin dashboards.

## Features

- **Product catalog** with search and filtering
- **User authentication** (sign‑up, login, password reset) using JWT
- **Shopping cart** persisted in local storage
- **Stripe integration** for secure payments
- **Admin panel** for managing products, orders, and users
- **Responsive UI** with a premium design (glassmorphism, animations)
- **Server‑side rendering** for SEO and fast initial load
- **API routes** using `next-connect` for clean request handling

## Tech Stack

| Layer | Technology |
|-------|------------|
| Front‑end | Next.js 15, React 19, Tailwind CSS, Geist Font |
| State Management | Redux Toolkit, React‑Redux |
| Backend / API | Next.js API routes, next‑connect |
| Database | MongoDB (via Mongoose) |
| Authentication | JWT, bcryptjs |
| Payments | Stripe, @stripe/stripe-js |
| File Uploads | Cloudinary |
| Email | Nodemailer |

## Getting Started

### Prerequisites

- **Node.js** (v20 or later)
- **npm** (or yarn / pnpm)
- **MongoDB** instance (local or Atlas)
- **Stripe** account for API keys

### Installation

```bash
# Clone the repository
git clone https://github.com/muhammad-husnain-ali-web/ecommerce-app.git
cd e-commerce

# Install dependencies
npm install
```

### Environment Variables

Create a `.env.local` file in the root with the following keys (replace placeholder values):

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/ecommerce
JWT_SECRET=your_jwt_secret
CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password
```

### Running the Development Server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Folder Structure

```
app/
├─ (admin)/          # Admin dashboard pages
├─ (auth)/           # Auth pages (login, register)
├─ api/              # API route handlers
├─ cart/             # Shopping cart UI
├─ checkout/         # Checkout flow
├─ context/          # React context providers
├─ globals.css       # Global CSS (Tailwind + custom styles)
├─ layout.js         # Root layout with providers and top loader
├─ provider.js       # Redux store provider
├─ redux/            # Redux slices
├─ search/           # Search component
├─ shop/             # Main shop page
└─ ...
```

## Scripts

| Script | Description |
|--------|-------------|
| `dev` | Starts the development server |
| `build` | Builds the app for production |
| `start` | Runs the production build |
| `lint` | Runs ESLint |

## Deployment

The app can be deployed to **Vercel** (recommended) or any Node.js hosting platform.

1. Push your code to a Git repository.
2. Connect the repo to Vercel and set the environment variables.
3. Vercel will automatically run `npm run build` and deploy.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-feature`).
3. Commit your changes with clear messages.
4. Open a pull request describing the changes.
