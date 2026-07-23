# ServiceEase – Local Service Booking and Management System

A beginner-friendly MERN stack project for learning and placement preparation.

## Features

- JWT registration, login, logout, and protected routes
- Profile editing, profile-picture upload, and password change
- Service search, category filters, price sorting, and admin CRUD
- Category CRUD
- Service booking, cancellation, and status management
- Review CRUD with automatic service-rating updates
- Admin dashboard and management screens

## Quick start

1. Install MongoDB locally, or use a MongoDB Atlas connection string.
2. Copy `backend/.env.example` to `backend/.env`.
3. Install and start the backend:

   ```bash
   cd backend
   npm install
   npm run seed
   npm run dev
   ```

4. In another terminal, install and start the frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. Open `http://localhost:5173`.

Seeded admin login: `admin@serviceease.com` / `Admin@123`

## API response format

Every endpoint returns:

```json
{ "success": true, "message": "...", "data": {} }
```

or:

```json
{ "success": false, "message": "...", "error": "..." }
```

