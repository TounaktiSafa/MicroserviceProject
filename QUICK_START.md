# Quick Start Guide - E-Health Microservices

## 🚀 Step-by-Step Execution Guide

### Prerequisites Check
- ✅ MySQL Server installed and running
- ✅ MySQL Workbench installed
- ✅ Java 17+ installed
- ✅ Maven 3.6+ installed
- ✅ Node.js 18+ installed
- ✅ Angular CLI installed (`npm install -g @angular/cli`)

---

## Step 1: Setup MySQL Databases (5 minutes)

### Using MySQL Workbench:

1. **Open MySQL Workbench**
2. **Create a new connection** (if not exists):
   - Hostname: `localhost`
   - Port: `3306`
   - Username: `root`
   - Password: `root`
3. **Click "Connect"**
4. **Open SQL Editor** (File → New Query Tab or `Ctrl+Shift+E`)
5. **Copy and paste this SQL**:

```sql
CREATE SCHEMA IF NOT EXISTS `doctordb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE SCHEMA IF NOT EXISTS `appointmentsdb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE SCHEMA IF NOT EXISTS `medical` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

6. **Click Execute** (⚡ button or `Ctrl+Enter`)
7. **Verify**: Refresh SCHEMAS panel - you should see 3 new databases

---

## Step 2: Start Backend Services (10 minutes)

### Open 5 Terminal/Command Prompt Windows

### Terminal 1: Eureka Server
```bash
cd "C:\Users\USER\Documents\Microservices e-health\eureka-server"
mvn clean install
mvn spring-boot:run
```
**Wait for**: `Started EurekaServerApplication`
**Check**: http://localhost:8761 (Eureka Dashboard)

---

### Terminal 2: API Gateway
```bash
cd "C:\Users\USER\Documents\Microservices e-health\api-gateway"
mvn clean install
mvn spring-boot:run
```
**Wait for**: `Started ApiGatewayApplication`

---

### Terminal 3: Authentication Service
```bash
cd "C:\Users\USER\Documents\Microservices e-health\auth-service"
mvn clean install
mvn spring-boot:run
```
**Wait for**: 
- `Started AuthServiceApplication`
- Check MySQL Workbench → `doctordb` → `users` table should be created

---

### Terminal 4: Appointment Service
```bash
cd "C:\Users\USER\Documents\Microservices e-health\appointment-service"
mvn clean install
mvn spring-boot:run
```
**Wait for**: 
- `Started AppointmentServiceApplication`
- Check MySQL Workbench → `appointmentsdb` → `appointments` table should be created

---

### Terminal 5: Prescription Service
```bash
cd "C:\Users\USER\Documents\Microservices e-health\prescription-service"
mvn clean install
mvn spring-boot:run
```
**Wait for**: 
- `Started PrescriptionServiceApplication`
- Check MySQL Workbench → `medical` → `prescriptions` and `medications` tables should be created

---

## Step 3: Start Frontend (2 minutes)

### Terminal 6: Angular Frontend
```bash
cd "C:\Users\USER\Documents\Microservices e-health\frontend"
npm install
ng serve
```
**Wait for**: `Application bundle generation complete`
**Open**: http://localhost:4200

---

## Step 4: Test the Application

### 4.1 Register a Doctor
1. Go to: http://localhost:4200/register
2. Select: **Doctor**
3. Fill in:
   - Username: `doctor1`
   - Email: `doctor1@example.com`
   - Password: `password123`
   - First Name: `John`
   - Last Name: `Smith`
   - Specialization: `Cardiology`
4. Click **Register**
5. **Note the User ID** from the response (you'll need it for appointments)

### 4.2 Register a Patient
1. Go to: http://localhost:4200/register
2. Select: **Patient**
3. Fill in:
   - Username: `patient1`
   - Email: `patient1@example.com`
   - Password: `password123`
   - First Name: `Jane`
   - Last Name: `Doe`
4. Click **Register**

### 4.3 Login as Patient
1. Go to: http://localhost:4200/login
2. Username: `patient1`
3. Password: `password123`
4. Click **Login**

### 4.4 Book an Appointment
1. Click **Book Appointment**
2. Doctor ID: `1` (or the ID from step 4.1)
3. Select Date & Time (future date)
4. Reason: `Regular checkup`
5. Click **Book Appointment**

### 4.5 Login as Doctor
1. Logout (click Logout button)
2. Login with:
   - Username: `doctor1`
   - Password: `password123`

### 4.6 Accept Appointment
1. Click **Appointments**
2. Find your pending appointment
3. Click **Accept**

### 4.7 Create Prescription
1. After accepting, click **Create Prescription**
2. Fill in:
   - Diagnosis: `Healthy, routine checkup`
   - Notes: `Continue regular exercise`
   - Medication Name: `Vitamin D`
   - Dosage: `1000 IU`
   - Frequency: `Once daily`
   - Duration: `30 days`
3. Click **Create Prescription**

### 4.8 View Prescription as Patient
1. Logout and login as `patient1`
2. Click **Prescriptions**
3. You should see your prescription!

---

## Verification Checklist

✅ **Eureka Server**: http://localhost:8761 shows all services registered
✅ **MySQL Workbench**: All 3 schemas exist with tables
✅ **Frontend**: http://localhost:4200 loads successfully
✅ **Registration**: Can register patients and doctors
✅ **Login**: Can login with credentials
✅ **Appointments**: Can book and accept appointments
✅ **Prescriptions**: Can create and view prescriptions

---

## Troubleshooting

### Service Won't Start
- Check if port is already in use
- Verify MySQL is running
- Check Java version: `java -version` (should be 17+)

### Database Connection Error
- Verify MySQL is running
- Check username/password: `root`/`root`
- Verify schemas are created
- Check MySQL Workbench connection

### Frontend Won't Connect
- Verify API Gateway is running (port 8080)
- Check browser console for errors
- Verify all backend services are running

### Tables Not Created
- Check service logs for errors
- Verify `ddl-auto: update` in `application.yml`
- Restart the service

---

## Service URLs

- **Eureka Dashboard**: http://localhost:8761
- **API Gateway**: http://localhost:8080
- **Frontend**: http://localhost:4200
- **Auth Service**: http://localhost:8089
- **Appointment Service**: http://localhost:8082
- **Prescription Service**: http://localhost:8083

---

## Next Steps

Once everything is running:
1. Explore the application features
2. Test all user flows
3. Check MySQL Workbench to see data being stored
4. Review the code structure
5. Customize as needed

**Happy Coding! 🎉**

