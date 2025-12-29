# E-Health Microservices Setup Guide

## Prerequisites

1. **Java 17+** - Install JDK 17 or higher
2. **Maven 3.6+** - Install Maven for building Spring Boot services
3. **Node.js 18+** - Install Node.js for Angular frontend
4. **Angular CLI** - Install globally: `npm install -g @angular/cli`
5. **MySQL** - Install MySQL Server and MySQL Workbench
   - Username: `root`
   - Password: `root`
   - Port: `3306` (default)

## Database Setup

### MySQL Database Setup

**IMPORTANT**: Before starting the services, you must set up MySQL databases.

See **MYSQL_SETUP.md** for detailed step-by-step instructions.

**Quick Setup**:
1. Open MySQL Workbench
2. Connect with username: `root`, password: `root`
3. Execute the following SQL:

```sql
CREATE SCHEMA IF NOT EXISTS `doctordb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE SCHEMA IF NOT EXISTS `appointmentsdb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE SCHEMA IF NOT EXISTS `medical` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

**Database Schemas**:
- `doctordb` - For authentication (users table)
- `appointmentsdb` - For appointments (appointments table)
- `medical` - For prescriptions (prescriptions and medications tables)

**Note**: Tables will be automatically created by Hibernate when services start.

## Running the Application

### Step 1: Start Eureka Server (Service Discovery)

```bash
cd eureka-server
mvn clean install
mvn spring-boot:run
```

Eureka Dashboard: http://localhost:8761

### Step 2: Start API Gateway

```bash
cd api-gateway
mvn clean install
mvn spring-boot:run
```

API Gateway: http://localhost:8080

### Step 3: Start Authentication Service

```bash
cd auth-service
mvn clean install
mvn spring-boot:run
```

Auth Service: http://localhost:8089

### Step 4: Start Appointment Service

```bash
cd appointment-service
mvn clean install
mvn spring-boot:run
```

Appointment Service: http://localhost:8082

### Step 5: Start Prescription Service

```bash
cd prescription-service
mvn clean install
mvn spring-boot:run
```

Prescription Service: http://localhost:8083

### Step 6: Start Angular Frontend

```bash
cd frontend
npm install
ng serve
```

Frontend: http://localhost:4200

## Using Docker Compose (Alternative)

To run all services with Docker:

```bash
docker-compose up -d
```

This will start all services including PostgreSQL.

## Testing the Application

### 1. Register a Patient

1. Go to http://localhost:4200/register
2. Select "Patient" as role
3. Fill in the registration form
4. Submit

### 2. Register a Doctor

1. Go to http://localhost:4200/register
2. Select "Doctor" as role
3. Fill in the registration form (including specialization)
4. Submit

### 3. Login

1. Go to http://localhost:4200/login
2. Enter your credentials
3. You'll be redirected to the appropriate dashboard

### 4. Book an Appointment (Patient)

1. Login as a patient
2. Go to "Book Appointment"
3. Enter doctor ID (you can find this from the doctor's user ID)
4. Select date and time
5. Add reason (optional)
6. Submit

### 5. Accept/Decline Appointment (Doctor)

1. Login as a doctor
2. Go to "Appointments"
3. View pending appointments
4. Click "Accept" or "Decline"

### 6. Create Prescription (Doctor)

1. Login as a doctor
2. Go to "Appointments"
3. Find an accepted appointment
4. Click "Create Prescription"
5. Fill in diagnosis, notes, and medications
6. Submit

### 7. View Prescriptions (Patient)

1. Login as a patient
2. Go to "Prescriptions"
3. View all your prescriptions

## API Endpoints

### Authentication Service (via API Gateway: http://localhost:8080)

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/validate` - Validate JWT token

### Appointment Service

- `POST /api/appointments` - Book appointment
- `GET /api/appointments/patient/{patientId}` - Get patient appointments
- `GET /api/appointments/doctor/{doctorId}` - Get doctor appointments
- `GET /api/appointments/{id}` - Get appointment by ID
- `PUT /api/appointments/{id}/accept` - Accept appointment
- `PUT /api/appointments/{id}/decline` - Decline appointment

### Prescription Service

- `POST /api/prescriptions` - Create prescription
- `GET /api/prescriptions/patient/{patientId}` - Get patient prescriptions
- `GET /api/prescriptions/doctor/{doctorId}` - Get doctor prescriptions
- `GET /api/prescriptions/{id}` - Get prescription by ID

## Troubleshooting

### Port Already in Use

If a port is already in use, you can change it in the respective `application.yml` file.

### Database Connection Issues

1. Ensure MySQL Server is running
2. Check MySQL credentials in `application.yml` files (root/root)
3. Verify schemas are created (doctordb, appointmentsdb, medical)
4. Check MySQL is listening on port 3306
5. See MYSQL_SETUP.md for detailed troubleshooting

### Service Discovery Issues

1. Ensure Eureka Server is running first
2. Check service registration at http://localhost:8761
3. Verify service names match in `application.yml`

### Frontend Not Connecting to Backend

1. Ensure API Gateway is running on port 8080
2. Check CORS configuration in API Gateway
3. Verify all backend services are running

## Project Structure

```
.
├── eureka-server/          # Service Discovery
├── api-gateway/            # API Gateway
├── auth-service/           # Authentication Service
├── appointment-service/    # Appointment Management
├── prescription-service/   # Prescription Management
├── frontend/               # Angular Frontend
├── docker-compose.yml      # Docker configuration
└── README.md               # Project documentation
```

## Notes

- All services use PostgreSQL databases
- JWT tokens are used for authentication
- Services communicate via Eureka service discovery
- API Gateway routes all requests to appropriate services
- Frontend communicates only with API Gateway

