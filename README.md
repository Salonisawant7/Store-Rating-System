# ⭐ Store Rating System

A full-stack web application that allows users to register, log in, browse stores, and submit ratings. The system supports role-based access for System Administrators, Store Owners, and Normal Users.

## 📌 Project Overview

The Store Rating System enables users to submit ratings (1–5) for registered stores. The application provides different functionalities based on user roles and follows a secure authentication mechanism.

## 🚀 Tech Stack

### Frontend
- React.js (Under Development)

### Backend
- Node.js
- Express.js

### Database
- MySQL
- Sequelize ORM

### Authentication
- JWT (JSON Web Token)
- bcrypt

### Development Tools
- Visual Studio Code
- Postman
- Git & GitHub

---

# Features

## Authentication

- User Registration
- User Login
- Password Hashing using bcrypt
- JWT Authentication
- Role-Based Authorization

---

## User Roles

### 1. System Administrator

- Add Stores
- Add Users
- Add Admin Users
- View All Users
- View All Stores
- Dashboard
- Search & Filter Users
- Search & Filter Stores

---

### 2. Normal User

- Register
- Login
- Browse Stores
- Search Stores
- Submit Rating (1–5)
- Update Submitted Rating
- Update Password

---

### 3. Store Owner

- Login
- View Average Rating
- View Users Who Rated Store
- Update Password

---

# Database Design

## Users Table

| Field | Type |
|---------|------|
| id | Integer |
| name | String |
| email | String |
| password | String |
| address | String |
| role | admin / user / owner |

---

## Stores Table

| Field | Type |
|---------|------|
| id | Integer |
| name | String |
| email | String |
| address | String |
| ownerId | Integer |

---

## Ratings Table

| Field | Type |
|---------|------|
| id | Integer |
| rating | Integer |
| userId | Integer |
| storeId | Integer |

---

# Folder Structure

```
Store-Rating-System
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/Salonisawant7/Store-Rating-System.git
```

Move into project

```bash
cd Store-Rating-System/backend
```

Install dependencies

```bash
npm install
```

Create `.env`

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_PASSWORD
DB_NAME=store_rating

JWT_SECRET=your_secret_key
```

Run project

```bash
npm run dev
```

Server

```
http://localhost:5000
```

---

# API Endpoints

## Authentication

| Method | Endpoint |
|----------|-------------------|
| POST | /api/auth/signup |
| POST | /api/auth/login |

---

## Stores

| Method | Endpoint |
|----------|----------------|
| GET | /api/stores |
| POST | /api/stores |

---

## Ratings

| Method | Endpoint |
|----------|----------------|
| POST | /api/ratings |
| PUT | /api/ratings/:id |

---

## Admin

| Method | Endpoint |
|----------|----------------------|
| GET | /api/admin/dashboard |

---

# Validation Rules

### Name

- Minimum 20 characters
- Maximum 60 characters

### Password

- 8–16 characters
- At least one uppercase letter
- At least one special character

### Address

- Maximum 400 characters

### Email

- Standard email format

---

# Current Project Status

✅ Express.js Setup

✅ MySQL Database Connection

✅ Sequelize Models

✅ User Registration

✅ Password Hashing

✅ JWT Authentication (In Progress)

🚧 Admin Dashboard

🚧 Store Management

🚧 Rating System

🚧 React Frontend

---

# Future Improvements

- Complete React Frontend
- Store Search & Filters
- Rating Analytics
- Responsive UI
- Pagination
- Better Error Handling
- Unit Testing
- API Documentation

---

# Author

**Saloni Sawant**

GitHub:
https://github.com/Salonisawant7

LinkedIn:
https://www.linkedin.com/in/saloni-sawant-b6a743267

---

# License

This project was developed as part of a Full Stack Developer Assignment using React, Express.js, MySQL, and Sequelize.
