# 🚀 Booking Platform REST API

A RESTful Booking Platform API built using **NestJS**, **TypeScript**, and **PostgreSQL**.

---

# 📌 Project Overview

This application allows customers to create bookings for available services while enabling authenticated users to manage services and booking statuses.

The project follows NestJS best practices using a modular architecture, JWT authentication, TypeORM, DTO validation, and Swagger documentation.

---

# ✨ Features

## Authentication

* User Registration
* User Login
* JWT Authentication
* Password Hashing using bcrypt

## Service Management

Authenticated users can:

* Create Service
* Update Service
* Delete Service
* View All Services
* View Service by ID

## Booking Management

Customers can:

* Create Booking (No Authentication Required)

Authenticated users can:

* View All Bookings
* View Booking by ID
* Update Booking Status
* Cancel Booking

---

# Business Rules

* Booking must belong to an existing service.
* Booking date cannot be in the past.
* Cancelled bookings cannot be marked as completed.
* Only authenticated users can manage services.
* Customers can create bookings without authentication.
* Duplicate bookings for the same service, date, and time are prevented.

---

# 🛠️ Tech Stack

* NestJS
* TypeScript
* PostgreSQL
* TypeORM
* JWT Authentication
* Passport
* Bcrypt
* Class Validator
* Swagger
* Docker

---

# 📁 Project Structure

```text
src/
│
├── auth/
├── users/
├── services/
├── bookings/
├── common/
│   └── filters/
├── config/
├── database/
│
├── app.module.ts
└── main.ts
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone <GITHUB_REPOSITORY_URL>
```

Go to the project

```bash
cd booking-api
```

Install dependencies

```bash
npm install
```

---

# 🔐 Environment Variables

Create a `.env` file in the project root.

```env
PORT=3000 

DB_HOST=localhost DB_PORT=5432 DB_USERNAME=<your_database_username> DB_PASSWORD=<your_database_password> DB_DATABASE=booking_platform 

JWT_SECRET=<your_jwt_secret> JWT_EXPIRES_IN=1d
```

---

# 🗄️ Database Setup

Create a PostgreSQL database named:

```text
booking_platform
```

Ensure PostgreSQL is running before starting the application.

---

# ▶️ Running the Application

Development

```bash
npm run start:dev
```

---

# 🐳 Docker

Build and run

```bash
docker compose up --build
```

---

🔄 Running Migrations

This project uses TypeORM with synchronize: true for development, so database tables are created automatically when the application starts.

In a production environment, TypeORM migrations should be used instead of synchronize to safely manage database schema changes.

If migrations are configured, they can be executed using:

npm run migration:run

----

# 📖 API Documentation

Swagger UI

```
http://localhost:3000/api
```

---

# 🔑 Authentication

Login using

```
POST /auth/login
```

Copy the returned JWT token.

In Swagger:

Click **Authorize**

Enter:

```
Bearer YOUR_JWT_TOKEN
```

You can now access protected endpoints.

---

# 📌 API Endpoints

## Authentication

| Method | Endpoint       |
| ------ | -------------- |
| POST   | /auth/register |
| POST   | /auth/login    |

---

## Services

| Method | Endpoint      |
| ------ | ------------- |
| POST   | /services     |
| GET    | /services     |
| GET    | /services/:id |
| PUT    | /services/:id |
| DELETE | /services/:id |

---

## Bookings

| Method | Endpoint             |
| ------ | -------------------- |
| POST   | /bookings            |
| GET    | /bookings            |
| GET    | /bookings/:id        |
| PATCH  | /bookings/:id/status |
| PATCH  | /bookings/:id/cancel |
| GET    | /bookings/search     |
| GET    | /bookings/status     |

---

# 📸 Sample API Workflow

1. Register a new user.
2. Login to obtain a JWT token.
3. Create a service.
4. Create a booking.
5. Update booking status.
6. Cancel booking if required.

---

# 📦 Bonus Features Implemented

* Swagger Documentation
* Docker Support
* DTO Validation
* JWT Authentication
* Search Bookings
* Filter Bookings by Status
* Prevent Duplicate Bookings
* Global Exception Handling

---

# 📌 Assumptions Made

* Users must register and log in before accessing protected Service Management endpoints.
* Customers can create bookings without authentication.
* A booking must always reference an existing service.
* Booking dates cannot be earlier than the current date.
* Duplicate bookings for the same service, date, and time are not allowed.
* Booking status is initialized as `PENDING`.
* A booking that has been cancelled cannot be updated to `COMPLETED`.
* PostgreSQL is installed and running locally on port `5432`.
* Environment variables are configured correctly in the `.env` file before starting the application.
* The application is intended for demonstration and technical assessment purposes and therefore uses `synchronize: true` during development.

---

# 🚀 Future Improvements

* Refresh Token Authentication
* Pagination
* Email Notifications
* Unit Testing
* Role-Based Authorization
* Booking Availability Calendar

---

# 👩‍💻 Author

**Ishini Shavindhya**

BSc (Hons) Information Technology (Software Engineering)

GitHub: https://github.com/ishini21

LinkedIn: https://www.linkedin.com/in/ishini-shavindhya

---

# 📄 License

This project was developed solely for the EN2H Backend Engineering Internship Technical Assessment.
