# HotelQR SaaS MVP

Web-based multi-hotel QR food ordering SaaS prototype built with React and Vite.

## Run

```bash
npm install
npm run dev -- --port 5173
```

Open:

- Public home page: `http://127.0.0.1:5173/`
- Login page: `http://127.0.0.1:5173/login`
- Admin workspace after login: `http://127.0.0.1:5173/app`
- Customer QR menu example: `http://127.0.0.1:5173/blue-orchid/table/12`

## Demo Logins

- Super admin: `superadmin` / `super123`
- Blue Orchid Hotel: `blueadmin` / `blue123`
- Summit Garden Inn: `summitadmin` / `summit123`
- Riverstone Lodge: `riveradmin` / `river123`

## Included

- Super admin hotel overview, activation status, hotel-wise order counts, and hotel access.
- Super admin hotel credential creation and editing.
- Super admin collapsible Hotel Management rows with editable hotel info, including hotel slug, name, logo, subscription, contact details, currency, tax, service, username, and password.
- Super admin sales graphics with day, 2-day, 3-day, weekly, 2-week, 3-week, monthly, 90-day, yearly, and custom date filters.
- Hotel admin login with password change while username stays read-only.
- Hotel admin sales graphics with the same preset filters and a custom date filter capped at 90 days.
- Hotel-owned Our Staff section with reception, kitchen, and manager roles.
- Hotel admin profile settings, staff list, table management, and generated table QR codes.
- Editable Tables & QR Codes section with serial-numbered tables, editable table numbers, add table, delete table, open, and print actions.
- Dedicated left-sidebar Menu section under Kitchen with category-based menu editing, compact collapsible item rows for large menus, availability toggles, duplication, and delete actions.
- Dedicated left-sidebar Hotel Profile section below Menu with editable hotel name/profile details and password change; hotel username stays read-only for hotel admins.
- Mobile-first QR customer menu with category tabs, local menu images, unavailable item blocking, sticky expandable cart, item notes, order notes, and order placement.
- Reception dashboard with table color statuses, approval flow, order state changes, merged bill, discounts, payment methods, and bill printing.
- Kitchen dashboard with live order tickets, item notes, ready/preparing actions, and kitchen ticket printing.
- Browser-print templates for QR codes, kitchen tickets, and customer bills.
- Seeded multi-tenant demo data stored in local browser storage.

## Project Structure

- `src/main.jsx` - React entry point.
- `src/views/App.jsx` - Main view layer and page/components.
- `src/database/seedData.js` - Demo database/seed data for hotels, menus, tables, staff, and orders.
- `src/database/storage.js` - Browser localStorage database adapter.
- `src/models/sales.js` - Business calculations such as totals, reports, and date filtering.
- `src/controllers/` - State-changing app actions for hotels, menu, tables, staff, and orders.
- `src/utils/print.js` - Browser print templates for QR codes, kitchen tickets, and bills.
- `src/styles.css` - Application styling.

## Next Production Steps

The UI models the target product behavior. For production, connect these screens to a real backend with PostgreSQL, authenticated role sessions, Socket.io/WebSocket rooms scoped by hotel ID, file storage for logos/menu images, audit logging, and server-side total calculation.
# hotel
