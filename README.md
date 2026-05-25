# SmartTech Ltd — Human Resource Management System (HRMS)

Full-stack web HRMS for SmartTech Ltd.

## Architecture

- **Frontend**: Vite + React (JS), React Router, Axios, Tailwind CSS, Context API for auth state.
- **Backend**: Node.js + Express, MongoDB via Mongoose, JWT auth, bcrypt password hashing, role-based access control (RBAC), Multer for profile photo uploads, PDFKit for report PDFs.
- **Database**: MongoDB (local or Atlas).

```
smarttech-hrms/
├── backend/                 # Express API
│   ├── src/
│   │   ├── config/          # db connection
│   │   ├── models/          # Mongoose schemas
│   │   ├── middleware/      # auth, RBAC, error handler, upload
│   │   ├── controllers/     # business logic
│   │   ├── routes/          # REST endpoints
│   │   └── utils/           # helpers (payroll calc, pdf)
│   ├── uploads/             # profile photos (created at runtime)
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/                # Vite + React SPA
    ├── src/
    │   ├── api/             # axios client
    │   ├── context/         # AuthContext
    │   ├── components/      # Layout, ProtectedRoute, etc.
    │   ├── pages/           # all screens
    │   └── App.jsx
    ├── index.html
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── vite.config.js
    └── package.json
```

## Roles

- **admin** — manage users, permissions, security.
- **hr** — manage employees, departments, payroll, leave, performance, reports.
- **employee** — view profile, attendance, salary, apply for leave, view performance.

## Quick start

### 1. Backend
```bash
cd backend
cp .env.example .env       # then edit values
npm install
npm run seed               # creates default admin + sample data
npm run dev                # http://localhost:5000
```
Default admin login (from seed):
- email: `admin@smarttech.local`
- password: `Admin@12345`

### 2. Frontend
```bash
cd frontend
npm install
npm run dev                # http://localhost:5173
```
The frontend reads `VITE_API_URL` from `.env` (defaults to `http://localhost:5000/api`).

## Modules implemented

1. Auth (register, login, logout, password reset, JWT, bcrypt, RBAC)
2. Employees (CRUD, photo upload, search)
3. Departments (CRUD, assign employees)
4. Attendance (check-in / check-out, reports, late tracking)
5. Leave (apply, approve/reject, history, types)
6. Payroll (basic + overtime + allowances − tax/deductions, payslip PDF, history)
7. Performance (HR evaluations, employee view)
8. Reports (employees, attendance, payroll, leave — PDF downloads)

## Security

- Passwords hashed with bcrypt (cost 10).
- JWT signed with `JWT_SECRET` from env, 1-day expiry.
- RBAC middleware enforces role on every protected route.
- Mongoose schema validation + express input checks.
- CORS restricted via `CLIENT_ORIGIN`.
- No secrets hardcoded — all via `.env`.

## Notes

This is an educational reference implementation. For production: add rate limiting, helmet CSP tuning, refresh tokens, email delivery for password reset, audit logs, and HTTPS termination.
