# 🏨 Hotel Booking and Management System

A full-stack hotel booking and management platform built using **React, Spring Boot Microservices, Node.js, Express.js, and PostgreSQL**. The system provides secure authentication, hotel and room management, customer bookings, and administrative booking controls.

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

The application follows a microservices architecture with a React frontend communicating through a centralized Node.js API Gateway.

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
      (8081)           (8082)           (8083)
          |               |               |
          +---------------+---------------+
                          |
                          v
                    BookingService
                       (8084)
                          |
                          v
                      PostgreSQL
```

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
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── services/
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## ⚙️ Prerequisites

Install the following:

- Java 21
- Node.js and npm
- PostgreSQL
- Git
- Maven (the backend projects include Maven wrappers)

## 🔧 Setup and Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Hotel_Booking_Management_System
```

### 2. Configure PostgreSQL

Create a PostgreSQL database:

```sql
CREATE DATABASE hotel_booking_db;
```

Configure your database username and password using environment variables.

### 3. Configure backend environment variables

Set the following environment variables on your system:

```text
DB_PASSWORD=your_postgresql_password
JWT_SECRET=your_secure_jwt_secret
```

Use the same JWT secret across all four backend services.

### 4. Start the backend microservices

Start each service in a separate terminal.

**AuthService**
```bash
cd backend/auth-service
./mvnw spring-boot:run
```

**HotelService**
```bash
cd backend/hotel-service
./mvnw spring-boot:run
```

**RoomService**
```bash
cd backend/room-service
./mvnw spring-boot:run
```

**BookingService**
```bash
cd backend/booking-service
./mvnw spring-boot:run
```

On Windows PowerShell, use `.\mvnw.cmd spring-boot:run` instead.

### 5. Start the API Gateway

Create an `api-gateway/.env` file:

```env
PORT=8080
AUTH_SERVICE_URL=http://localhost:8081
HOTEL_SERVICE_URL=http://localhost:8082
ROOM_SERVICE_URL=http://localhost:8083
BOOKING_SERVICE_URL=http://localhost:8084
```

Install dependencies and start:

```bash
cd api-gateway
npm install
npm run dev
```

### 6. Start the React frontend

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Install dependencies and start:

```bash
cd frontend
npm install
npm run dev
```

Open:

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

## 👩‍💻 Author

**Pakkela Kiranmai**

AI & Data Science Graduate

- GitHub: [Pakkela-Kiranmai](https://github.com/Pakkela-Kiranmai)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/pakkela-kiranmai-76066328a/)

---

*Developed as a full-stack microservices-based Hotel Booking and Management System.*