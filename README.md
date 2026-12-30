# 🏨 Hotel Booking and Management System

A full-stack hotel booking and management platform built using **React, Spring Boot Microservices, Node.js, Express.js, and PostgreSQL**.

The application provides secure authentication, hotel and room management, customer bookings, and administrative booking controls through a microservices-based architecture.

## 🚀 Features

### Customer Features
- Customer registration and login.
- Secure JWT-based authentication.
- Browse available hotels and rooms.
- View room details, prices, and capacity.
- Create hotel room bookings.
- View personal booking history.
- Cancel eligible bookings.

### Admin Features
- Secure administrator login.
- Add, update, and manage hotels.
- Add, update, and manage rooms.
- Update room availability and status.
- View all customer bookings.
- Filter bookings by status.
- Confirm and cancel bookings.

### Backend Features
- Microservices-based architecture.
- RESTful APIs.
- PostgreSQL database integration.
- JWT authentication and role-based authorization.
- Password hashing using BCrypt.
- Booking date validation and room availability checks.
- Prevention of overlapping room bookings.
- Centralized API Gateway.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Java 21, Spring Boot |
| Microservices | Spring Boot REST APIs |
| API Gateway | Node.js, Express.js |
| Database | PostgreSQL |
| Authentication | Spring Security, JWT, BCrypt |
| API Communication | REST, Axios |
| Build Tools | Maven, npm |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

The application follows a microservices architecture. The React frontend communicates with backend services through a centralized Node.js API Gateway.

```text
                  React Frontend
                    (Port 5173)
                         |
                         v
                   API Gateway
                    (Port 8080)
                         |
         +---------------+---------------+
         |               |               |
         v               v               v
    AuthService     HotelService     RoomService
      (8081)          (8082)           (8083)
                                         ^
                                         |
                                   BookingService
                                      (8084)
                                         |
                                         v
                                    RoomService
                                         |
                                         v
                                     PostgreSQL
```

Each backend microservice connects to the PostgreSQL database.

## 📁 Project Structure

```text
Hotel_Booking_Management_System/
│
├── api-gateway/
│   ├── src/
│   │   ├── config/
│   │   ├── routes/
│   │   └── server.js
│   ├── package.json
│   └── .gitignore
│
├── backend/
│   ├── auth-service/
│   ├── hotel-service/
│   ├── room-service/
│   └── booking-service/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── services/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Prerequisites

Install the following software:

- Java 21
- Node.js and npm
- PostgreSQL
- Git

The backend projects include Maven wrappers, so a separate Maven installation is not required.

## 🔧 Setup and Installation

### 1. Clone the repository

```bash
git clone https://github.com/OWNER/REPOSITORY.git
cd Hotel_Booking_Management_System
```

Replace `OWNER/REPOSITORY` with the actual GitHub repository path.

### 2. Configure PostgreSQL

Create the database:

```sql
CREATE DATABASE hotel_booking_db;
```

Configure your PostgreSQL username and password using environment variables.

### 3. Configure backend environment variables

Set these environment variables on your system:

```text
DB_PASSWORD=your_postgresql_password
JWT_SECRET=your_secure_jwt_secret
```

Use the same JWT secret across all four backend services.

Never commit actual passwords or secrets to GitHub.

### 4. Start the backend microservices

Open a separate terminal for each service.

**AuthService**

```powershell
cd backend\auth-service
.\mvnw.cmd spring-boot:run
```

**HotelService**

```powershell
cd backend\hotel-service
.\mvnw.cmd spring-boot:run
```

**RoomService**

```powershell
cd backend\room-service
.\mvnw.cmd spring-boot:run
```

**BookingService**

```powershell
cd backend\booking-service
.\mvnw.cmd spring-boot:run
```

### 5. Start the API Gateway

Create an `api-gateway/.env` file:

```env
PORT=8080
AUTH_SERVICE_URL=http://localhost:8081
HOTEL_SERVICE_URL=http://localhost:8082
ROOM_SERVICE_URL=http://localhost:8083
BOOKING_SERVICE_URL=http://localhost:8084
```

Install dependencies:

```powershell
cd api-gateway
npm install
npm run dev
```

### 6. Start the React frontend

Create a `frontend/.env` file:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Install dependencies and start the application:

```powershell
cd frontend
npm install
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## 🌐 Service Ports

| Service | Port |
|---|---:|
| React Frontend | 5173 |
| API Gateway | 8080 |
| AuthService | 8081 |
| HotelService | 8082 |
| RoomService | 8083 |
| BookingService | 8084 |
| PostgreSQL | 5432 |

## 🔐 Security

- JWT-based authentication.
- Role-based access control for customers and administrators.
- BCrypt password hashing.
- Protected backend endpoints.
- Database credentials and JWT secrets supplied through environment variables.
- Sensitive environment files excluded from version control.

## 🧪 Testing

The application has been manually tested for:

- Customer registration and login.
- Administrator authentication.
- Hotel and room CRUD operations.
- Booking creation and history.
- Customer booking cancellation.
- Administrator booking confirmation and cancellation.
- Room availability and overlapping booking validation.
- Invalid booking dates and guest capacity.
- Unauthorized and forbidden access.

## 📌 Future Enhancements

- Online payment gateway integration.
- Hotel image uploads.
- Email booking confirmations.
- Advanced hotel search and filtering.
- Booking analytics dashboard.
- Docker-based deployment.
- Cloud deployment and CI/CD integration.

---

**Hotel Booking and Management System** — A full-stack application demonstrating microservices architecture, REST API development, frontend integration, and database management.