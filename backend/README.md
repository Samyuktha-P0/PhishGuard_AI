# PhishGuard AI — Backend

Authentication and per-user URL scan dataset API for **PhishGuard AI**, built with Node.js, Express, JWT, and Node's built-in SQLite (`node:sqlite`).

## Features

- **User Registration (`POST /api/auth/signup`)**: Stores `username`, `email`, `age`, `profession`, and scrypt-hashed `password`.
- **User Login (`POST /api/auth/signin`)**: Authenticates via `username`, `email`, and `password`, returning a signed JWT.
- **Session Lookup (`GET /api/auth/me`)**: Verifies bearer token and returns the authenticated user profile.
- **Per-User Dataset (`GET /api/scans`, `POST /api/scans`, `DELETE /api/scans/:id`, `DELETE /api/scans`)**: Isolates every user's scanned/intercepted URLs in SQLite (`data/phishguard.db`) by `user_id`.

## Running Locally

```bash
cd backend
npm install
npm run dev
```

The backend runs on `http://localhost:5000` by default.
