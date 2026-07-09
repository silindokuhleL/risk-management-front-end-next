# Risk Management Frontend

Next.js frontend integration shell for a Laravel Sanctum API with Spatie Permission roles and permissions.

This repository started from the Laravel Breeze Next.js stack and is used as the frontend authentication layer for the Risk Management / RBAC proof project.

## Portfolio Proof Status

Current status:

- Public frontend repository: available.
- Laravel Breeze / Next.js authentication shell: available.
- Axios API client: available.
- `useAuth` hook for Sanctum authentication: available.
- Protected app layout and navigation shell: available.
- Full risk dashboard UI proof: still to connect/capture.
- Browser screenshots: still to capture after the frontend is connected to the backend locally.

Related backend:

- [rick-management-backend-api](https://github.com/silindokuhleL/rick-management-backend-api)

## What This Project Proves

- Next.js frontend integration with a Laravel API.
- SPA-style authentication against Laravel Sanctum.
- Reusable auth-aware React hooks.
- Shared Axios client with backend credentials enabled.
- Protected application layout for logged-in users.
- Foundation for a risk-management interface powered by backend RBAC.

## Tech Stack

- Next.js 14
- React 18
- JavaScript
- Tailwind CSS
- Axios
- SWR
- Laravel Sanctum integration

## Key Files

```text
src/hooks/auth.js          # Sanctum auth flow and middleware checks
src/lib/axios.js           # Shared API client
src/app/(auth)             # Guest/auth layout
src/app/(app)              # Protected app layout
src/components             # Shared UI primitives
```

## Local Setup

Install dependencies:

```bash
npm install
```

Create the frontend environment file:

```bash
cp .env.example .env.local
```

Set the backend URL:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

Run the frontend:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Backend Requirements

The Laravel backend should be running with:

- Sanctum configured.
- CORS/session domains configured for the frontend URL.
- Seeded users, roles, and permissions.
- `/api/user` returning the authenticated user with roles and permissions.

## Verification Checklist

- [ ] `npm install` completes successfully.
- [ ] `npm run lint` passes.
- [ ] `npm run build` passes.
- [ ] Login works against the Laravel backend.
- [ ] `/api/user` returns user, roles, and permissions after login.
- [ ] Admin user sees admin-level navigation.
- [ ] Super admin user sees user-management capability.
- [ ] Browser screenshots captured for login, dashboard shell, and role-aware UI.

## Portfolio Notes

This frontend should be shown together with the Laravel backend. The backend currently carries the stronger RBAC evidence because it contains the Spatie Permission migrations, role/permission seeder, seeded users, Sanctum auth routes, and authenticated `/api/user` endpoint.

The next proof step is to run both projects locally, log in as the seeded admin and super admin users, and capture Browser screenshots that show different permission scopes.
