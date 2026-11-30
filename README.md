# E-SHOP

A responsive, Pakistan-focused e-commerce frontend built with React, TypeScript, and Tailwind CSS.

## Overview

E-SHOP is a demonstration storefront where users can browse products, view product details, manage a shopping cart, and complete a simulated checkout. Prices are displayed in Pakistani Rupees (PKR).

This is a frontend-only project. Product and category data are stored locally, while cart and interface interactions are handled in the browser. There is no application backend, database, external product API, or real payment processing.

## Pages

- **Home** — storefront landing page and featured content.
- **Products** — product catalogue with search, category filtering, and sorting.
- **Product Details** — individual product information.
- **Cart** — cart management, quantity updates, and simulated checkout/order confirmation.
- **Contact** — contact information and frontend contact form.
- **Not Found** — fallback page for unknown routes.

## Features

- Responsive storefront layout for desktop, tablet, and mobile.
- Product search, category filtering, and sorting.
- Product detail navigation.
- Add-to-cart and remove-from-cart actions.
- Cart quantity controls and automatic total calculation.
- Frontend checkout with demonstration payment options.
- Local browser state; no real payments or sensitive payment details are collected.

## Technology

- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS 4
- Zustand for client-side state
- Formik and Yup for form handling and validation

## Requirements

- Node.js (LTS recommended)
- npm

Node.js and npm are used as development tools to install dependencies and run Vite. They do not provide an application backend.

## Installation and running

Clone the repository:

```bash
git clone https://github.com/Daniyal-ali-code/E-SHOP.git
cd E-SHOP
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed in the terminal. Vite commonly uses `http://localhost:5173/`.

## Production build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project structure

```text
src/
  components/   Reusable layout, catalogue, product, cart, and UI components
  data/         Local product and category data
  pages/        Route-level page components
  stores/       Client-side application state
  i18n/         Interface translations
  lib/          Shared utilities
  App.tsx       Application routes
  main.tsx      Application entry point
public/         Static public assets
```

## Notes

- All product and order content is demonstration data.
- Checkout does not contact a payment gateway or create a real-world order.
- Retain the included `LICENSE` file when redistributing source material covered by its terms.
