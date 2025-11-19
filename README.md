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
   - Copy `server/.env.example` to `server/.env`.
   - Provide real values for each key:
     - `PORT`: Defaults to `5000`. Change only if the port is busy.
     - `MONGO_URI`: MongoDB connection string (see [Configuring MongoDB](#configuring-mongodb)).
     - `JWT_SECRET`: Any long random string (e.g., use `openssl rand -base64 32`).
     - `CLIENT_URL`: Frontend dev origin (`http://localhost:5173` for Vite dev server).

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

## Running Locally in VS Code

1. **Open the repo**: `File → Open Folder…` and choose the project root.
2. **Install recommended extensions** (optional but helpful):
   - ESLint
   - Tailwind CSS IntelliSense
   - Thunder Client or REST Client for API testing.
3. **Use split terminals**:
   - Terminal A: `cd server && npm run dev`
   - Terminal B: `cd client && npm run dev`
4. **Environment file management**:
   - Create `server/.env` inside VS Code (right-click → “New File”).
   - Use the template from `.env.example` and fill in secrets via the built-in editor.
5. **Debugging tips**:
   - Set breakpoints in `server` JavaScript files and use the built-in “Run and Debug” panel with a “Node.js” configuration.
   - For the frontend, install the “Debugger for Chrome” extension or use browser devtools + Vite’s overlay for runtime errors.

## Configuring MongoDB

You can point `MONGO_URI` to either a local MongoDB instance or a hosted Atlas cluster.

### Option A: MongoDB Atlas (hosted)
1. Create a free Atlas account and project.
2. Build a cluster, then create a database user with a strong password.
3. Allow network access from your IP (or `0.0.0.0/0` for dev only).
4. Copy the connection string, replace `<password>` and `<dbname>`.
5. Paste the string into `MONGO_URI` inside `server/.env`.

### Option B: Local MongoDB
1. Install MongoDB Community Server or run via Docker:
   ```bash
   docker run -d --name taskpilot-mongo -p 27017:27017 mongo:6
   ```
2. Use the URI `mongodb://localhost:27017/taskpilot` in your `.env`.
3. (Optional) Use MongoDB Compass to visualize collections.

After configuring MongoDB, restart the backend dev server so it reconnects with the new settings.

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