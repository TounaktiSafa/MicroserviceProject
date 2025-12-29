# E-Health Microservices Project

A full-stack microservices e-health application with Angular frontend and Spring Boot backend.

## Architecture

- **API Gateway**: Routes requests to appropriate microservices
- **Service Discovery (Eureka)**: Service registration and discovery
- **Authentication Service**: Handles user authentication for patients and doctors
- **Appointment Service**: Manages appointment booking, acceptance, and decline
- **Prescription Service**: Handles medical prescription creation and retrieval
- **Angular Frontend**: User interface for patients and doctors

## Services

1. **eureka-server**: Service discovery server
2. **api-gateway**: API Gateway for routing
3. **auth-service**: Authentication and authorization
4. **appointment-service**: Appointment management
5. **prescription-service**: Prescription management
6. **frontend**: Angular application

## Prerequisites

- Java 17+
- Node.js 18+
- Angular CLI
- Maven 3.6+
- MySQL Server with MySQL Workbench
  - Username: `root`
  - Password: `root`
- Docker (optional)

## Running the Application

### Backend Services

1. Start Eureka Server:
```bash
cd eureka-server
mvn spring-boot:run
```

2. Start API Gateway:
```bash
cd api-gateway
mvn spring-boot:run
```

3. Start Authentication Service:
```bash
cd auth-service
mvn spring-boot:run
```

4. Start Appointment Service:
```bash
cd appointment-service
mvn spring-boot:run
```

5. Start Prescription Service:
```bash
cd prescription-service
mvn spring-boot:run
```

### Frontend

```bash
cd frontend
npm install
ng serve
```

### Using Docker Compose

```bash
docker-compose up -d
```

## API Endpoints

### Authentication Service
- POST `/api/auth/register` - Register new user (patient/doctor)
- POST `/api/auth/login` - Login
- GET `/api/auth/validate` - Validate JWT token

### Appointment Service
- POST `/api/appointments` - Book appointment (Patient)
- GET `/api/appointments/patient/{patientId}` - Get patient appointments
- GET `/api/appointments/doctor/{doctorId}` - Get doctor appointments
- PUT `/api/appointments/{id}/accept` - Accept appointment (Doctor)
- PUT `/api/appointments/{id}/decline` - Decline appointment (Doctor)

### Prescription Service
- POST `/api/prescriptions` - Create prescription (Doctor)
- GET `/api/prescriptions/patient/{patientId}` - Get patient prescriptions
- GET `/api/prescriptions/doctor/{doctorId}` - Get doctor prescriptions
- GET `/api/prescriptions/{id}` - Get prescription by ID

## Default Ports

- Eureka Server: 8761
- API Gateway: 8080
- Auth Service: 8089
- Appointment Service: 8082
- Prescription Service: 8083
- Frontend: 4200
- MySQL: 3306

## Database Setup

**IMPORTANT**: Before running the application, set up MySQL databases.

1. Open MySQL Workbench
2. Connect with root/root credentials
3. Create schemas: `doctordb`, `appointmentsdb`, `medical`
4. See **MYSQL_SETUP.md** for detailed instructions

Tables will be automatically created by Hibernate when services start.

