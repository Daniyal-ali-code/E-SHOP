# E-SHOP

A responsive, Pakistan-focused e-commerce storefront frontend built with React, TypeScript, and Tailwind CSS. The application demonstrates a shopping flow from product discovery through a simulated checkout, with prices displayed in Pakistani Rupees (PKR).

## Project scope

E-SHOP is a **frontend-only demonstration**. Product and category data are local to the application, and cart state is managed in the browser. There is no application backend, database, external product API, real order processing, or payment gateway.

## Main features

- Responsive storefront for desktop, tablet, and mobile layouts.
- Product catalogue with search, category filtering, and sorting.
- Product detail navigation.
- Add-to-cart, remove-from-cart, and quantity controls.
- Automatic cart total calculation.
- Simulated checkout and order confirmation.
- Client-side form handling and validation.
- Localized PKR price presentation.

## Pages

| Page | Purpose |
|---|---|
| Home | Storefront landing page and featured content |
| Products | Product catalogue, search, filters, and sorting |
| Product Details | Information for an individual product |
| Cart | Cart contents, quantity updates, and totals |
| Checkout | Demonstration checkout flow |
| Contact | Contact information and frontend contact form |
| Not Found | Fallback for unknown routes |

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

Node.js and npm are development tools used to install packages and run the Vite development server. They do not provide an application backend.

## Installation

```bash
git clone https://github.com/Daniyal-ali-code/E-SHOP.git
cd E-SHOP
npm ci
npm run dev
```

Because the repository includes `package-lock.json`, `npm ci` installs the locked dependency versions without rewriting the lockfile. If you intentionally change dependencies, use `npm install` and commit the resulting lockfile update.

Open the local address printed in the terminal. Vite commonly uses http://localhost:5173/.

## Production build

```bash
npm run build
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

## Validation

Before submitting changes, run npm run build. This checks that Vite can compile the production frontend. Also run the application locally and manually check the catalogue, product details, search and filters, cart quantity controls, and simulated checkout.

No automated test suite is documented in this repository.

## Important notes

- Product and order content is demonstration data.
- Checkout does not contact a payment gateway or create a real-world order.
- The contact form is part of the frontend; do not assume it sends messages to a server.
- Do not enter real payment details or sensitive personal information.
- A live deployment URL is not listed because one has not been verified.

## License

Retain the included LICENSE file when redistributing source material covered by its terms.
