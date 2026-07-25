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
- Risk Register page at `/risks`: available.
- Controls page at `/controls`: available.
- Action Plans page at `/action-plans`: available.
- Dashboard summary page at `/dashboard`: available.
- Browser-verified Laravel API integration: available.
- Seeded dashboard summary counts render from the backend with risks, controls, and action plans in one overview.
- Seeded risk records render from the backend with owners, statuses, inherent scores, residual scores, and review dates.
- Seeded control records render from the backend with linked risks, owners, control type, effectiveness, status, due dates, and test dates.
- Seeded action plan records render from the backend with linked risks, linked controls, owners, priorities, statuses, due dates, and completion dates.

Related backend:

- [risk-management-backend-api](https://github.com/silindokuhleL/risk-management-backend-api)

## What This Project Proves

- Next.js frontend integration with a Laravel API.
- SPA-style authentication against Laravel Sanctum.
- Reusable auth-aware React hooks.
- Shared Axios client with backend credentials enabled.
- Protected application layout for logged-in users.
- Foundation for a risk-management interface powered by backend RBAC.
- A real risk-domain page that consumes the protected Laravel `/api/risks` endpoint.
- Summary cards and tabular risk records backed by seeded API data.
- A real control-domain page that consumes the protected Laravel `/api/controls` endpoint.
- Summary cards and tabular control records backed by seeded API data.
- A real action-plan page that consumes the protected Laravel `/api/action-plans` endpoint.
- Summary cards and tabular action-plan records backed by seeded API data.
- A real dashboard page that consumes the protected Laravel `/api/dashboard/summary` endpoint.
- One overview combining seeded risk, control, and action-plan metrics.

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
src/app/(app)/dashboard    # Dashboard Summary API proof page
src/app/(app)/risks        # Risk Register API proof page
src/app/(app)/controls     # Control Register API proof page
src/app/(app)/action-plans # Action Plan API proof page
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
- `/api/risks` returning permission-protected risk register data.
- `/api/controls` returning permission-protected control register data.
- `/api/action-plans` returning permission-protected action plan data.
- `/api/dashboard/summary` returning permission-protected dashboard totals.

## Verification Checklist

- [x] `npm install` completes successfully.
- [x] `npm run lint` passes.
- [x] `npm run build` passes.
- [x] Login works against the Laravel backend.
- [x] `/api/user` returns user, roles, and permissions after login.
- [x] Admin user sees admin-level navigation.
- [x] Super admin user sees user-management capability.
- [x] Browser verification completed for login, dashboard shell, and role-aware UI.
- [x] Browser verification completed for `/risks` rendering seeded API records.
- [x] Browser verification completed for `/controls` rendering seeded API records.
- [x] Browser verification completed for `/action-plans` rendering seeded API records.
- [x] Browser verification completed for `/dashboard` rendering seeded summary metrics.

## Dashboard Summary Proof

Verified locally on 2026-07-09 with the Laravel backend on `http://localhost:8000` and this frontend on `http://localhost:3000`.

![Dashboard summary proof](public/proof/dashboard-summary.png)

Local demo access:

Seed users and role assignments are created by the related backend seeders.
Use only local test credentials from your own seeded environment, and rotate
all credentials before any deployment.

Browser verification confirmed:

- Login reaches the protected dashboard as `Luyanda`.
- `/dashboard` loads from the Laravel `/api/dashboard/summary` endpoint.
- The dashboard renders one combined overview for risks, controls, and action plans.
- Summary cards show `3` total risks, `3` total controls, `3` total actions, and `3` open work items.
- Risk breakdown shows `1` open, `1` mitigating, `1` monitoring, and `1` high inherent risk.
- Control breakdown shows `1` active, `1` remediation item, `1` effective, and `1` untested control.
- Action-plan breakdown shows `1` open, `1` in-progress, `1` blocked, and `1` critical action.

## Risk Register Proof

Verified locally on 2026-07-09 with the Laravel backend on `http://localhost:8000` and this frontend on `http://localhost:3000`.

Local demo access:

Seed users and role assignments are created by the related backend seeders.
Use only local test credentials from your own seeded environment, and rotate
all credentials before any deployment.

Browser verification confirmed:

- Login reaches the protected dashboard as `Luyanda`.
- Sidebar exposes the `Risk Register` link for the admin user.
- `/risks` loads from the Laravel `/api/risks?per_page=20` endpoint.
- Three seeded records render in the table:
  - `Unauthorised access to risk data` owned by `Sinokuhle`, status `mitigating`, inherent score `20`, residual score `8`.
  - `Delayed action plan follow-up` owned by `Luyanda`, status `monitoring`, inherent score `12`, residual score `6`.
  - `Incomplete control evidence` owned by `Luyanda`, status `open`, inherent score `15`, residual score `8`.
- Summary cards show `3` total risks, `1` open risk, `1` mitigating risk, and `1` high inherent risk.

## Control Register Proof

Verified locally on 2026-07-09 with the Laravel backend on `http://localhost:8000` and this frontend on `http://localhost:3000`.

Local demo access:

Seed users and role assignments are created by the related backend seeders.
Use only local test credentials from your own seeded environment, and rotate
all credentials before any deployment.

Browser verification confirmed:

- Login reaches the protected dashboard as `Luyanda`.
- Sidebar exposes the `Controls` link for the admin user.
- `/controls` loads from the Laravel `/api/controls?per_page=20` endpoint.
- Three seeded records render in the table:
  - `Quarterly role and permission review` linked to `Unauthorised access to risk data`, owned by `Sinokuhle`, type `Preventive`, effectiveness `Effective`, status `Active`.
  - `Weekly overdue action review` linked to `Delayed action plan follow-up`, owned by `Luyanda`, type `Detective`, effectiveness `Partially Effective`, status `Remediation Required`.
  - `Evidence attachment completeness check` linked to `Incomplete control evidence`, owned by `Luyanda`, type `Corrective`, effectiveness `Untested`, status `Draft`.
- Summary cards show `3` total controls, `1` active control, `1` remediation item, and `1` effective control.

## Action Plan Proof

Verified locally on 2026-07-09 with the Laravel backend on `http://localhost:8000` and this frontend on `http://localhost:3000`.

Local demo access:

Seed users and role assignments are created by the related backend seeders.
Use only local test credentials from your own seeded environment, and rotate
all credentials before any deployment.

Browser verification confirmed:

- Login reaches the protected dashboard as `Luyanda`.
- Sidebar exposes the `Action Plans` link for the admin user.
- The sidebar points to `/action-plans`; the older `/action_plans` route is no longer linked.
- `/action-plans` loads from the Laravel `/api/action-plans?per_page=20` endpoint.
- Three seeded records render in the table:
  - `Automate stale permission alerts` linked to `Unauthorised access to risk data` and `Quarterly role and permission review`, owned by `Sinokuhle`, priority `High`, status `In Progress`.
  - `Escalate overdue risk actions` linked to `Delayed action plan follow-up` and `Weekly overdue action review`, owned by `Luyanda`, priority `Critical`, status `Open`.
  - `Add evidence upload requirement` linked to `Incomplete control evidence` and `Evidence attachment completeness check`, owned by `Luyanda`, priority `Medium`, status `Blocked`.
- Summary cards show `3` total actions, `1` open action, `1` in-progress action, and `1` critical action.

## Portfolio Notes

This frontend should be shown together with the Laravel backend. The backend carries the RBAC/auth evidence through Spatie Permission migrations, role/permission seeders, seeded users, Sanctum auth routes, authenticated `/api/user`, and the protected `/api/dashboard/summary`, `/api/risks`, `/api/controls`, and `/api/action-plans` workflows.

The next proof step is optional polish: rename or explain the typoed backend repository name, then expand the workflow with reporting views.
