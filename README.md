# Hospital Management System (MERN)

A full-stack hospital management system built with **React, Node.js, Express, and MongoDB**. This project follows **clean architecture** so that the UI, business rules, and database logic stay separate and easy to maintain.

## Features

- User signup/login with JWT authentication
- Doctor listing
- Book appointments
- Admin dashboard summary
- Patient records management

## Folder Structure

```
/workspace/ChatGPT---Clone
├── client
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src
│       ├── api
│       ├── components
│       ├── pages
│       ├── styles
│       ├── App.jsx
│       └── main.jsx
├── server
│   ├── package.json
│   ├── .env.example
│   └── src
│       ├── app.js
│       ├── server.js
│       ├── config
│       ├── database
│       ├── domain
│       ├── application
│       ├── infrastructure
│       ├── middleware
│       └── presentation
├── index.html
├── script.js
└── style.css
```

## Setup Guide

### 1) Backend (Node + Express)

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

> Update `MONGODB_URI` and `JWT_SECRET` inside `.env` before starting.

### 2) Frontend (React)

```bash
cd client
npm install
npm run dev
```

Then visit `http://localhost:5173`.

## API Overview

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login and receive JWT
- `GET /api/doctors` - List doctors (requires auth)
- `POST /api/appointments` - Book appointment (patient role)
- `GET /api/appointments/me` - Patient appointment history
- `GET /api/admin/overview` - Admin dashboard totals (admin role)
- `GET /api/records/me` - Get patient record (patient role)
- `PUT /api/records/me` - Update patient record

## Clean Architecture (Beginner-Friendly Explanation)

Think of the project like a hospital building:

1. **Presentation Layer** (Reception)
   - This is where requests enter the system.
   - Example: Express routes and controllers (`/presentation`).

2. **Application Layer** (Nurses)
   - They follow procedures to make sure the request is handled correctly.
   - Example: Use cases like `createAppointment` (`/application/usecases`).

3. **Domain Layer** (Doctors)
   - The core rules of the system. These rules never talk directly to the database or UI.
   - Example: Entities and repository interfaces (`/domain`).

4. **Infrastructure Layer** (Medical equipment)
   - Implements the real database logic using MongoDB/Mongoose.
   - Example: `UserRepositoryMongo` and `DoctorRepositoryMongo` (`/infrastructure`).

Because each layer has one job, it’s easier to change or test later. If you swap MongoDB for another database, you only change the **infrastructure layer**.

## Notes

- JWTs are created on login/signup and sent in the `Authorization: Bearer <token>` header.
- Roles include `admin`, `doctor`, and `patient`. Role checks happen in middleware.

