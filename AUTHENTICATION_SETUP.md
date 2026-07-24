# Insurance Fullstack Setup Guide

## Authentication & JWT Implementation

This guide will help you set up the JWT authentication system with role-based access control for both users and admins.

## Prerequisites

- Node.js (v14+) installed
- MongoDB running locally or a connection string
- npm or yarn package manager

## Backend Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Edit `backend/.env`:
```
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_this_in_production_12345
MONGODB_URI=mongodb://localhost:27017/insurance_db
NODE_ENV=development
```

### 3. Seed Database with Test Data

```bash
npm run seed
```

This will create test users and admins:
- **Test User:** email: `user@example.com`, password: `password123`
- **Test Admin:** username: `admin1`, password: `admin123`

### 4. Start Backend Server

```bash
npm run dev
```

Server will run on `http://localhost:5000`

## Frontend Setup

### 1. Install Dependencies

```bash
cd insurance
npm install
```

### 2. Start Frontend Dev Server

```bash
npm run dev
```

Frontend will run on `http://localhost:5173` (or specified port)

## Features Implemented

### Authentication System

✅ **JWT Token-Based Authentication**
- Secure token generation and verification
- Automatic token refresh on requests
- Token stored in localStorage

✅ **Role-Based Access Control**
- Admin role (SuperAdmin, Admin, Manager)
- User role
- Protected routes based on roles
- Unauthorized access handling

✅ **Login System**
- User login with email and password
- Admin login with username and password
- Form validation
- Error handling with user feedback

✅ **Session Management**
- Automatic logout on token expiration
- Manual logout functionality
- User info displayed in navbar
- Role badge in navbar

## API Endpoints

### Authentication Endpoints

```
POST /api/auth/login
- User login
- Body: { email, password }
- Response: { success, token, user }

POST /api/auth/admin-login
- Admin login
- Body: { admin_username, password }
- Response: { success, token, admin }

POST /api/auth/register
- User registration
- Body: { username, email, password, address, city, state, zip_code, phone_number }
- Response: { success, token, user }
```

## Frontend Components

### AuthContext (`src/context/AuthContext.jsx`)
- Manages authentication state globally
- Provides login/logout functions
- Stores user info and JWT token

### ProtectedRoute (`src/components/ProtectedRoute.jsx`)
- Wrapper for routes that require authentication
- Redirects to login if not authenticated
- Supports role-based access control

### Login Flow
1. User enters credentials
2. API request is made to backend
3. JWT token is received and stored
4. User is redirected to dashboard
5. Token is included in all subsequent requests

## Security Features

- Passwords hashed with bcryptjs (10 salt rounds)
- JWT tokens with 7-day expiration
- Authorization header validation
- Role-based route protection
- Automatic logout on 401 errors
- CORS enabled for secure requests

## Testing the Login

### User Login
1. Navigate to http://localhost:5173/login
2. Click "User Login" tab
3. Enter:
   - Email: `user@example.com`
   - Password: `password123`
4. Click "Sign In"

### Admin Login
1. Navigate to http://localhost:5173/login
2. Click "Admin Login" tab
3. Enter:
   - Admin Username: `admin1`
   - Password: `admin123`
4. Click "Sign In"

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in `.env`
- Default: `mongodb://localhost:27017/insurance_db`

### CORS Errors
- Backend has CORS enabled on all routes
- If issues persist, check that backend is running on port 5000

### Token Not Persisting
- Check browser's localStorage under Application tab
- Clear localStorage and login again if having issues

### Admin/User Not Found
- Run `npm run seed` in backend to populate database
- Check MongoDB connection and database name

## Next Steps

1. Implement password reset functionality
2. Add email verification for new users
3. Add multi-factor authentication (MFA)
4. Implement refresh token rotation
5. Add audit logging for admin actions
6. Implement rate limiting on login endpoint
7. Add social login integration

## File Structure

```
backend/
├── models/
│   ├── User.js
│   └── Admin.js
├── routes/
│   └── auth.js
├── middleware/
│   └── auth.js
├── config/
│   └── database.js
├── seed.js
├── server.js
└── .env

insurance/
├── src/
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── components/
│   │   ├── ProtectedRoute.jsx
│   │   └── Navbar.jsx
│   ├── api/
│   │   └── apiClient.js
│   ├── pages/
│   │   └── LoginPage.jsx
│   └── App.jsx
└── package.json
```
