# Employee Attendance System

A full-stack attendance tracking system built with MERN stack (MongoDB, Express, React, Node.js).

## Features

### Employee
- Register/Login
- Mark daily attendance (Check In / Check Out)
- View attendance history
- Dashboard with monthly stats
- View monthly summary

### Manager
- View all employees' attendance
- Filter by employee/date (UI implemented, backend supports it)
- View team attendance summary
- Dashboard with team stats
- Export reports (Placeholder UI)

## Tech Stack
- **Frontend**: React, Redux Toolkit, TailwindCSS, Vite
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Authentication**: JWT, bcryptjs

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally (or use Atlas URI)

### Backend Setup
1. Navigate to `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file (copy from `.env.example`):
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/employee-attendance
   JWT_SECRET=your_jwt_secret
   ```
4. Seed the database (optional):
   ```bash
   node seed.js
   ```
5. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Attendance
- `POST /api/attendance/checkin`
- `POST /api/attendance/checkout`
- `GET /api/attendance/my-history`
- `GET /api/attendance/today`
- `GET /api/attendance/all` (Manager)

### Dashboard
- `GET /api/dashboard/employee`
- `GET /api/dashboard/manager`

## Screenshots
(Add screenshots here after running the app)
