# Progience · IT Asset Management

A complete, working IT Asset Management platform with a polished dark UI themed to the Progience
logo (deep navy + blue), a login page, and every submodule wired to a real REST API.

**No database required.** All data is seeded in memory inside the Express server, so you can run the
whole product immediately and connect a database later.

---

## Quick start

Requirements: **Node.js 18+**

```bat
start-dev.bat
```

Or manually:

```bat
cd backend
npm install
node server.js
```

Then open **http://localhost:5000** — the Express server serves both the API and the web app.

### Demo login

| Field    | Value                  |
| -------- | ---------------------- |
| Email    | `admin@progience.com`  |
| Password | `progience123`         |

The login card has an **Autofill** button, so you can sign in with one click.

---

## What works

| Module          | Capabilities                                                                                   |
| --------------- | ---------------------------------------------------------------------------------------------- |
| **Login**       | Split-screen branded login, validation, show/hide password, demo autofill, session persistence |
| **Dashboard**   | 6 KPI cards, status donut, category bars, 6-month assignment trend, warranty watchlist, recent assets, activity feed |
| **Assets**      | Search, category/status filters, add, edit, delete, CSV export, full asset detail page with specs, procurement, deployment, assignment history and tickets |
| **Assignments** | Create assignment (auto-sets asset to *In Use*), mark returned (auto-returns asset to *Available*), status badges |
| **Employees**   | Directory cards with search, add employee, live assigned-asset counts                          |
| **Maintenance** | Ticket KPIs, status filters, raise ticket (asset → *Under Maintenance*), update status/cost/notes (resolve restores asset status) |
| **Licenses**    | Seat utilisation bars, renewal countdowns, spend summary, edit seats/usage/renewal/cost/status  |
| **Vendors**     | Supplier cards with contact details, ratings, asset counts, CSV export                         |
| **Reports**     | Category/department/license charts, lifecycle donut, warranty exposure table, CSV exports       |
| **Settings**    | Profile summary, notification preferences (saved in browser), reload data, true demo reset, sign out |

Every mutation calls the API, refreshes the in-memory store, updates the sidebar counters and the
notification bell, and shows a toast.

---

## Project structure

```
ITAsset/
├── backend/
│   ├── server.js          # Express API + seed data + static hosting (single source of truth)
│   ├── routes/            # legacy scaffolding (unused by the running app)
│   ├── controllers/       # legacy scaffolding
│   ├── models/            # Mongoose model prepared for a future database
│   └── package.json
├── frontend/
│   ├── public/
│   │   ├── login.html     # branded sign-in page  →  /
│   │   ├── app.html       # application shell     →  /app.html
│   │   ├── css/theme.css  # full design system
│   │   └── js/app.js      # router, views, charts, forms, API client
│   ├── pages/ …           # earlier Next.js attempt (not used)
│   └── package.json       # earlier Next.js attempt (not used)
├── start-dev.bat
└── README.md
```

The live app is intentionally framework-free: plain HTML + CSS + JavaScript served by Express. This
removes build tooling and makes the whole product run from one command.

---

## API reference

Base URL: `http://localhost:5000`

### Auth
| Method | Endpoint            | Purpose                              |
| ------ | ------------------- | ------------------------------------ |
| POST   | `/api/auth/login`   | Sign in → `{ token, user }`          |
| GET    | `/api/auth/demo`    | Demo credentials                     |

### Data
| Method | Endpoint                       | Purpose                                        |
| ------ | ------------------------------ | ---------------------------------------------- |
| GET    | `/api/stats`                   | Aggregated dashboard/report metrics            |
| GET    | `/api/activity`                | Recent activity feed                           |
| GET    | `/api/assets`                  | List assets (`?q=&category=&status=`)          |
| GET    | `/api/assets/:id`              | Asset + assignment & ticket history            |
| POST   | `/api/assets`                  | Create asset                                   |
| PUT    | `/api/assets/:id`              | Update asset                                   |
| DELETE | `/api/assets/:id`              | Delete asset (+ related records)               |
| GET    | `/api/employees`               | Directory with initials and asset counts       |
| POST   | `/api/employees`               | Add employee                                   |
| GET    | `/api/assignments`             | Assignment register (enriched)                 |
| POST   | `/api/assignments`             | Assign asset → asset becomes *In Use*          |
| PUT    | `/api/assignments/:id/return`  | Return asset → asset becomes *Available*       |
| GET    | `/api/maintenance`             | Tickets (enriched with asset names)            |
| POST   | `/api/maintenance`             | Raise ticket → asset becomes *Under Maintenance*|
| PUT    | `/api/maintenance/:id`         | Update status/cost/notes (resolve syncs asset) |
| GET    | `/api/licenses`                | License contracts                              |
| PUT    | `/api/licenses/:id`            | Update seats, usage, renewal, cost, status     |
| GET    | `/api/vendors`                 | Vendors                                        |
| POST   | `/api/reset`                   | Restore the original seed dataset              |

### Seed data
24 assets · 10 employees · 10 assignments · 5 maintenance tickets · 6 licenses · 6 vendors.

---

## Design system

- **Palette sampled from the Progience logo**: navy `#071733` / `#0a1e42`, blue `#3b82f6` / `#60a5fa`,
  with cyan, violet and status accents.
- **Fonts**: `Sora` for display headings, `Inter` for interface text (loaded from Google Fonts with
  system fallbacks).
- **Components**: KPI cards, conic-gradient donuts, animated bars, SVG area charts, data tables,
  badges, modals, toasts, person/vendor cards, switches, skeleton loading states.
- **Responsive**: collapsible sidebar and stacked layouts below 980px.

---

## Connecting a real database later

1. Add a database driver (e.g. `mongoose`) to `backend/`.
2. Replace the in-memory arrays in `backend/server.js` with queries from
   `backend/models/assetModel.js` and new models for employees, assignments, maintenance, licenses,
   vendors and activity.
3. Keep the response shapes identical — the frontend needs no changes.
4. Persist the token check in `POST /api/auth/login` against real users.

Each collection is a plain array of objects, and every route already has create/read/update/delete
logic to map onto a model.

---

## Notes

- The `frontend/pages`, `frontend/components`, `frontend/styles` and `frontend/package.json` files are
  from an earlier Next.js prototype and are not used by the running application.
- Tokens are demo-only and are not validated server-side; this is intentional for the MVP.
- The dataset resets when the server restarts, or instantly via **Settings → Reset demo state**.
