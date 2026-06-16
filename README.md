# StoreRate - Store Rating Platform

StoreRate is a full-stack web application that allows users to submit ratings for registered stores. The platform supports role-based access for system administrators, normal users, and store owners.

The application provides separate dashboards and functionalities for each user role, including store management, user management, ratings management, search, filtering, sorting, and secure authentication.

---

## Tech Stack

### Frontend

- React.js
- React Router DOM
- Redux Toolkit
- Axios
- CSS3

### Backend

- Node.js
- Express.js
- MySQL
- JWT Authentication
- bcrypt.js
- express-validator

---

## User Roles

The application supports three types of users:

1. System Administrator
2. Normal User
3. Store Owner

Each role has different permissions and access after login.

---

## Features

### Authentication

- Single login system for all users
- Role-based dashboard redirection
- JWT-based authentication
- Secure password hashing using bcrypt
- Logout functionality
- Password update functionality for logged-in users

---

## System Administrator Features

The system administrator can:

- View dashboard statistics
  - Total users
  - Total stores
  - Total submitted ratings

- Add new users
  - Admin users
  - Normal users
  - Store owners

- Add new stores
- View all users
- View all stores
- View user details
- View store ratings
- Filter users by:
  - Name
  - Email
  - Address
  - Role

- Filter stores by:
  - Name
  - Email
  - Address

- Sort listings in ascending or descending order
- Logout from the system

---

## Normal User Features

A normal user can:

- Sign up on the platform
- Login to the platform
- View all registered stores
- Search stores by name and address
- View store details
  - Store name
  - Store address
  - Overall rating
  - User's submitted rating

- Submit rating for a store
- Modify previously submitted rating
- Update password
- Logout from the system

---

## Store Owner Features

A store owner can:

- Login to the platform
- View owner dashboard
- See average rating of their store
- View users who submitted ratings for their store
- Update password
- Logout from the system

---

## Form Validations

The application includes validation for all important forms.

### Name

- Minimum 20 characters
- Maximum 60 characters

### Address

- Maximum 400 characters

### Password

- 8 to 16 characters
- Must include at least one uppercase letter
- Must include at least one special character

### Email

- Must follow valid email format

### Rating

- Rating must be between 1 and 5

---

## Project Structure

```bash
store-rating-platform/
│
├── backend/
│   ├── database/
│   │   └── schema.sql
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── scripts/
│   │   ├── utils/
│   │   ├── validators/
│   │   └── server.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

---

## Database Setup

Create a MySQL database using the provided schema file.

### Step 1: Open MySQL

Login to MySQL using terminal or MySQL Workbench.

### Step 2: Run Schema

Execute the SQL file:

```sql
SOURCE backend/database/schema.sql;
```

The schema creates the required database and tables.

Database name:

```txt
store_rating_platform
```

Main tables:

```txt
users
stores
ratings
```

---

## Backend Setup

Go to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

Update the `.env` file with local MySQL credentials:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=store_rating_platform

JWT_SECRET=store_rating_secret_key
JWT_EXPIRES_IN=7d
```

Seed initial data:

```bash
npm run seed
```

Start backend server:

```bash
npm run dev
```

Backend will run on:

```txt
http://localhost:5000
```

---

## Frontend Setup

Go to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

Add backend API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend development server:

```bash
npm run dev
```

Frontend will run on:

```txt
http://localhost:5173
```

---

## Demo Login Credentials

After running the seed command, the following accounts can be used for testing.

### System Administrator

```txt
Email: admin@demo.com
Password: Admin@123
```

### Normal User

```txt
Email: user@demo.com
Password: User@123
```

### Store Owner

```txt
Email: owner@demo.com
Password: Owner@123
```

---

## API Overview

### Auth APIs

```txt
POST /api/auth/signup
POST /api/auth/login
PUT  /api/auth/password
```

### Admin APIs

```txt
GET  /api/admin/dashboard
GET  /api/admin/users
POST /api/admin/users
GET  /api/admin/users/:id
GET  /api/admin/stores
POST /api/admin/stores
```

### Store APIs

```txt
GET /api/stores
```

### Rating APIs

```txt
POST /api/ratings/:storeId
```

### Owner APIs

```txt
GET /api/owner/dashboard
```

---

## Sorting and Filtering

The application supports sorting and filtering for important listings.

### User Listing Filters

```txt
Name
Email
Address
Role
```

### Store Listing Filters

```txt
Name
Email
Address
```

### Sorting

Listings support ascending and descending sorting for key fields such as:

```txt
Name
Email
Address
Role
Rating
Created Date
```

---

## Security

- Passwords are hashed using bcrypt before storing in the database.
- Authentication is handled using JWT.
- Protected routes are implemented on the frontend.
- Role-based authorization is implemented on the backend.
- Only authorized roles can access restricted APIs.

---

## Application Flow

1. User opens the application.
2. User logs in using email and password.
3. Backend validates credentials.
4. JWT token is generated after successful login.
5. User is redirected based on role.
6. Each role can access only permitted features.
7. Ratings submitted by users update store rating statistics.
8. Store owners can view rating insights for their store.

---

## Key Highlights

- Clean full-stack project structure
- Role-based authentication and authorization
- Responsive React user interface
- Secure backend APIs
- MySQL database integration
- Store rating submission and modification
- Admin dashboard with statistics
- Filtering and sorting support
- Form validation on frontend and backend

---

## How to Run the Complete Project

Run backend:

```bash
cd backend
npm install
npm run seed
npm run dev
```

Run frontend in a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application:

```txt
http://localhost:5173
```

---

## Author

Developed by Sai Vilas Dasgude
