# MERN TaskPilot

A production-ready MERN-style task management application that demonstrates JWT-based authentication, task CRUD, and profile management with a modern React + Tailwind frontend.

## Project Structure

```
client/   # React + Vite + Tailwind frontend
server/   # Express + MongoDB backend
```

## Prerequisites

- Node.js 18+
- npm
- MongoDB database (local or hosted)

## Setup

1. **Install dependencies**
   ```bash
   cd client && npm install
   cd ../server && npm install
   ```

2. **Environment variables**
   - Copy `server/.env.example` to `server/.env` and fill in `MONGO_URI`, `JWT_SECRET`, and any overrides.

## Running the Apps

### Backend
```bash
cd server
npm run dev
```
Runs Express on `http://localhost:5000` with nodemon.

### Frontend
```bash
cd client
npm run dev
```
Starts Vite dev server on `http://localhost:5173`.

## API Overview

Detailed request/response examples live in [`server/API_DOCS.md`](server/API_DOCS.md). High level endpoints:

- `POST /api/auth/signup`, `POST /api/auth/login`
- `GET /api/profile/me`, `PUT /api/profile/me`
- `GET|POST /api/tasks`, `GET|PUT|DELETE /api/tasks/:id`

All `/api/profile/*` and `/api/tasks/*` endpoints require `Authorization: Bearer <token>`.

## Scaling to Production

- **Secrets & Config**: Move secrets to managed services (AWS Parameter Store, Hashicorp Vault) and never commit `.env`. Use CI/CD to inject env vars.
- **Deployment Model**: Serve the built React app (from `client/dist`) via CDN or reverse proxy (NGINX) and proxy `/api` to the Express service, ideally behind HTTPS with a shared domain to avoid CORS.
- **Auth Hardening**: Consider httpOnly secure cookies and refresh tokens, token rotation, and short-lived access tokens. Rate-limit auth endpoints.
- **CORS & HTTPS**: Lock CORS to production origins and enforce HTTPS everywhere via your load balancer or CDN.
- **Data Layer**: Add pagination and server-side filtering/sorting on `/api/tasks` for large datasets. Use MongoDB indexes on `user`, `status`, `priority` fields.
- **Observability**: Add structured logging (e.g., pino/winston), monitoring (Prometheus), and error tracking (Sentry) across both frontend and backend.
- **Scaling Backend**: Run multiple stateless Express instances behind a load balancer. Use connection pooling for MongoDB (Atlas) and configure retries/backoffs.

## Scripts

- `client: npm run dev` – local React dev server
- `client: npm run build` – production build (outputs to `client/dist`)
- `server: npm run dev` – nodemon with live reload
- `server: npm start` – production Express server

