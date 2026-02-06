# Clean Architecture Starter (Frontend + Backend + Database)

## Tech Stack
- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Backend:** Node.js + Express (Clean Architecture)
- **Database:** PostgreSQL (via Prisma ORM)

## Folder Structure
```
backend/
  prisma/
  src/
    application/
    config/
    domain/
    infrastructure/
    interfaces/
frontend/
  src/
```

## API Routes
| Method | Route | Description | Auth |
| ------ | ----- | ----------- | ---- |
| GET | `/api/health` | Service health check | No |
| POST | `/api/auth/register` | Register a user | No |
| POST | `/api/auth/login` | Authenticate a user | No |
| GET | `/api/auth/profile` | Get current user profile | Yes (Bearer token) |

## Validation
- Uses **Zod** schemas in `backend/src/application/validators` for request validation.

## Authentication
- JWT-based authentication with short-lived access tokens.
- Protected routes use the `authenticate` middleware.

## Security Best Practices Included
- **Helmet** for HTTP security headers.
- **CORS** configured (replace `*` with allowed origins in production).
- **Password hashing** with bcrypt.
- **Input validation** with Zod.
- **Centralized error handling** to avoid leaking stack traces.
- **Environment variables** required for secrets and DB configuration.

## Step-by-Step Setup Instructions

### 1) Backend Setup
```bash
cd backend
cp .env.example .env
npm install
npm run generate
npm run migrate
npm run dev
```

### 2) Database Setup
- Ensure PostgreSQL is running locally.
- Update `DATABASE_URL` in `backend/.env` with your credentials.

### 3) Frontend Setup
```bash
cd frontend
python -m http.server 5173
```
- Open `http://localhost:5173` in your browser.

### 4) Try the API
- Register → Login → Load Profile using the UI.

## Project Explanation (Simple Words)
This project is a basic website with a secure login system. The frontend is the screen you see in the browser, and the backend is the server that handles logins and saves users in the database. The code is separated into clear layers so it stays organized and easy to grow.
