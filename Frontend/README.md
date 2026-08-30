# Forkline Lite — Frontend-Only Food Delivery App

A complete, frontend-only React food delivery app with **two** role-based dashboards (Customer and Restaurant — no Admin). Built with React, React Router, Tailwind CSS, Context API, and localStorage. No backend, no Axios, no JWT, no payment gateway, no map API — everything is mock data and frontend state, exactly as specified.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build
```

> This sandbox has no network access, so dependencies couldn't be installed/built here. Every file was statically validated instead — every import cross-checked against real exports (60 files, zero mismatches) and brackets balanced everywhere. Run `npm install` locally to get going.

## Demo login

`/login` has two "Quick demo access" buttons:
- **Customer demo** → `aditi@example.com` / `password123`
- **Restaurant demo** → `owner@basilandbone.com` / `password123` (manages "Basil & Bone")

New accounts can also be created via `/register` or `/register/restaurant` — they're stored in `localStorage` alongside the seed accounts.

## How persistence works

Everything lives in `localStorage` under the `forkline_` prefix, wrapped by `src/utils/storage.js`:

| Key | What it holds |
|---|---|
| `forkline_session` | The currently logged-in user |
| `forkline_users` | Full mock user table (seed + anyone who registers) |
| `forkline_cart` / `forkline_saved_for_later` | Cart state |
| `forkline_orders` | Customer-facing order history |
| `forkline_restaurant_orders` | Restaurant-facing order queue |
| `forkline_foods` | All food items (edited from the Restaurant dashboard, read everywhere) |
| `forkline_categories` | Food categories |
| `forkline_addresses` | Saved delivery addresses |
| `forkline_restaurant_overrides` | Edits made on the Restaurant Profile page (name, open/closed, etc.), merged onto the static restaurant catalog |

Custom hooks in `src/hooks/` (`useOrders`, `useRestaurantOrders`, `useMenu`, `useCategories`, `useAddresses`, `useRestaurants`) wrap each of these so components never touch `localStorage` directly.

## Project structure

```
src/
├── components/     # navbar, sidebar, cards, dialogs, upload, map, timeline, skeletons
├── pages/
│   ├── auth/         # Login, Register (user + restaurant), Forgot/Reset Password
│   ├── user/          # Home, Restaurants, Food, Cart, Checkout, Orders, Tracking, Profile
│   └── restaurant/    # Dashboard, Orders, Menu, Categories, Profile, Analytics, Settings
├── layouts/          # UserLayout (+ mobile bottom nav), RestaurantLayout (+ sidebar)
├── context/          # AuthContext (mock auth/session), CartContext (cart, no coupons)
├── hooks/            # localStorage-backed CRUD hooks for orders/menu/categories/etc.
├── data/             # Seed mock data: users, restaurants, foods, categories, orders, delivery partners
├── routes/           # AppRoutes.jsx (role-based protected routing), ProtectedRoute.jsx
└── utils/            # storage.js (localStorage helper), format.js (dates/currency/ids)
```

## Role-based routing

- `/login`, `/register`, `/register/restaurant`, `/forgot-password`, `/reset-password` — public
- `/user/*` — requires role `USER`
- `/restaurant/*` — requires role `RESTAURANT`

A `USER` can never reach `/restaurant/*` and vice versa — mismatched roles bounce back to their own dashboard; logged-out visitors go to `/login`. No `ADMIN` role, dashboard, or route exists anywhere in the app.

## What's simulated (frontend-only, on purpose)

- **Checkout/payment**: UPI/Card/Net Banking/COD are selectable but there's no real payment gateway — placing an order just writes it to `localStorage`.
- **Live tracking**: `OrderTracking.jsx` advances the order through the delivery pipeline (`Order Placed → … → Delivered`) using a `setInterval` timer, no WebSocket/backend involved.
- **Map**: `src/components/map/MapView.jsx` is a styled decorative placeholder — no external map API is used anywhere.
- **Image upload**: `src/components/common/ImageUpload.jsx` reads files client-side with `FileReader` and stores them as base64 data URLs — no server upload.
- **Invoice download**: generated client-side as a plain `.txt` file via a `Blob`.

## Design system

Warm food-delivery palette (charcoal `#201A16`, cream `#FFF9F2`, chili red `#E14434`, mango `#F2A93B`, basil green `#3E7A4C`), Outfit for display type, Inter for body copy. Shared component classes (`.btn-primary`, `.card`, `.input`, `.skeleton`, etc.) live in `src/index.css`; design tokens in `tailwind.config.js`.
