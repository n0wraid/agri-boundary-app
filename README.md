# AgriScope

A modular React frontend for **Development of a method for verifying the boundaries of adjacent agricultural fields using earth remote sensing data**.

> **Prototype notice:** this app uses synthetic sample records and a decorative parcel sketch. It does not connect to Sentinel-2, load real satellite imagery, or perform boundary analysis. The verification action is a UI demonstration only.

The sign-in flow is also a frontend demonstration, not production authentication: it uses a preset sample analyst, collects no password, and does not verify identities or persist profile changes beyond the current page session.

## Features

- Field registry and search
- Dashboard metrics and verification alerts
- Boundary-verification workspace
- Notification drawer and shared toast feedback
- Demo sign-in, editable analyst profile, and sign-out
- Loading, success, and error states through mock asynchronous APIs
- Feature-based modules with Context API state management
- Search, status filtering, and CSV export for the sample field list

## Architecture

![AgriScope frontend architecture](./docs/architecture.png)

- `src/context/` - application-wide state and provider
- `src/features/` - authentication, dashboard, field, verification, and notification modules
- `src/components/` - reusable shared presentation components
- `src/services/` - mock API and data-access boundary
- `src/hooks/` - shared Context API hook

UI components consume application context or local module state. Mock asynchronous services separate data access from feature components. Independent modules communicate through shared context.

## Assignment deliverables

- [Technical report (APA 7)](./docs/AgriScope_Technical_Report_APA7.docx)
- [Architecture diagram](./docs/architecture.png)

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

## Build and lint

```bash
npm run build
npm run lint
```
