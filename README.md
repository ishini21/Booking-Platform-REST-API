# 🚀 Booking Platform REST API

## Project Overview

This project is a RESTful Booking Platform API developed using **NestJS**, **TypeScript**, **PostgreSQL**, and **TypeORM** as part of the **EN2H Backend Engineering Internship Technical Assessment**.

The API allows authenticated users to manage services while allowing customers to create bookings. It follows REST API best practices with JWT authentication, DTO validation, Swagger documentation, and a modular architecture.

---

# Features

## Authentication

* User Registration
* User Login
* JWT Authentication
* Password Hashing using bcrypt

## Service Management

Authenticated users can:

* Create a Service
* Update a Service
* Delete a Service
* View All Services
* View a Service by ID

## Booking Management

Customers can:

* Create a Booking (No Authentication Required)

Authenticated users can:

* View All Bookings
* View Booking by ID
* Update Booking Status
* Cancel Bookings

## Bonus Features

* Swagger API Documentation
* Docker Support
* Global Exception Handling
* Search Bookings
* Filter Bookings by Status

---

# Tech Stack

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

# Installation Steps

## Clone Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd booking-platform-api
```

## Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file using `.env.example`.

Example:

```env
PORT=3000
NODE_ENV=development

POSTGRES_USER=your_username
POSTGRES_PASSWORD=your_password
POSTGRES_DB=booking_platform

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your_username
DB_PASSWORD=your_password
DB_DATABASE=booking_platform

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
```

---

# Database Setup

1. Install PostgreSQL.
2. Create a database named:

```text
booking_platform
```

3. Update your `.env` file with your PostgreSQL credentials.

---

# Running the Application

Development

```bash
npm run start:dev
```

Production

```bash
npm run build
npm run start:prod
```

Using Docker

```bash
docker compose up --build
```

---

# Running Migrations

This project uses TypeORM with automatic schema synchronization during development.

```bash
npm run migration:run
```

> **Note:** In this project, `synchronize` is enabled only during development (`NODE_ENV=development`). In a production environment, database schema changes should be managed using TypeORM migrations.

---

# API Documentation

Swagger UI is available at:

```text
http://localhost:3000/api
```

After logging in:

1. Copy the JWT token.
2. Click **Authorize** in Swagger.
3. Enter:

```text
Bearer YOUR_JWT_TOKEN
```

You can now access protected endpoints.

---

# API Endpoints

## Authentication

| Method | Endpoint       |
| ------ | -------------- |
| POST   | /auth/register |
| POST   | /auth/login    |

## Services

| Method | Endpoint      |
| ------ | ------------- |
| POST   | /services     |
| GET    | /services     |
| GET    | /services/:id |
| PUT    | /services/:id |
| DELETE | /services/:id |

## Bookings

| Method | Endpoint                  |
| ------ | ------------------------- |
| POST   | /bookings                 |
| GET    | /bookings                 |
| GET    | /bookings/:id             |
| PATCH  | /bookings/:id/status      |
| PATCH  | /bookings/:id/cancel      |
| GET    | /bookings/search?keyword= |
| GET    | /bookings/status?status=  |

---

# Assumptions Made

* Users must register and log in before accessing protected Service Management endpoints.
* Customers can create bookings without authentication.
* Every booking must reference an existing service.
* Booking dates cannot be in the past.
* Duplicate bookings for the same service, date, and time are not allowed.
* New bookings are created with a `PENDING` status.
* Cancelled bookings cannot be updated to `COMPLETED`.
* PostgreSQL is installed and configured before running the application.
* The project uses automatic schema synchronization only in development mode.

---

# Future Improvements

* Refresh Token Authentication
* Role-Based Access Control (RBAC)
* Pagination for APIs
* Email Notifications
* Unit & Integration Testing
* Booking Availability Calendar
* File Upload Support
* Rate Limiting
* CI/CD Pipeline
* Production-ready Database Migrations

---

# Project Structure

```text
src/
├── auth/
├── users/
├── services/
├── bookings/
├── common/
│   └── filters/
├── app.module.ts
└── main.ts
```

---

# Live Demo

Live API

https://booking-platform-api-7how.onrender.com/

Swagger Documentation

https://booking-platform-api-7how.onrender.com/api

---

# Author

**Ishini Shavindhya**

BSc (Hons) Information Technology (Software Engineering)

LinkedIn: https://www.linkedin.com/in/ishini-shavindhya

---

# License

This project was developed for the EN2H Backend Engineering Internship Technical Assessment.
