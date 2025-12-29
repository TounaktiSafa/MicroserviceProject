# MySQL Database Setup Guide for E-Health Microservices

## Prerequisites

- MySQL Server installed and running (or MySQL Workbench)
- MySQL root user with password: `root`
- MySQL Server running on port `3306` (default)

## Database Schema Setup

You need to create **3 schemas** (databases) in MySQL:

1. **doctordb** - For authentication service (users table)
2. **appointmentsdb** - For appointment service (appointments table)
3. **medical** - For prescription service (prescriptions and medications tables)

## Step-by-Step Setup Instructions

### Method 1: Using MySQL Workbench (Recommended)

#### Step 1: Open MySQL Workbench

1. Launch **MySQL Workbench**
2. Connect to your MySQL server using:
   - **Hostname**: `localhost` (or `127.0.0.1`)
   - **Port**: `3306`
   - **Username**: `root`
   - **Password**: `root`

#### Step 2: Create Schemas

1. Click on the **SQL Editor** tab (or press `Ctrl+Shift+E`)
2. Copy and paste the following SQL script:

```sql
-- Create doctordb schema for authentication service
CREATE SCHEMA IF NOT EXISTS `doctordb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create appointmentsdb schema for appointment service
CREATE SCHEMA IF NOT EXISTS `appointmentsdb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create medical schema for prescription service
CREATE SCHEMA IF NOT EXISTS `medical` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Grant all privileges to root user
GRANT ALL PRIVILEGES ON doctordb.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON appointmentsdb.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON medical.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
```

3. Click the **Execute** button (or press `Ctrl+Enter`)
4. You should see "3 row(s) affected" messages

#### Step 3: Verify Schemas Created

1. In the left sidebar, click the **refresh** icon (circular arrow) next to "SCHEMAS"
2. You should now see three new schemas:
   - `doctordb`
   - `appointmentsdb`
   - `medical`

#### Step 4: Tables Will Be Auto-Created

The tables will be automatically created by Hibernate when you start the services:
- **doctordb.users** - Created by auth-service
- **appointmentsdb.appointments** - Created by appointment-service
- **medical.prescriptions** - Created by prescription-service
- **medical.medications** - Created by prescription-service

### Method 2: Using MySQL Command Line

1. Open Command Prompt or Terminal
2. Connect to MySQL:

```bash
mysql -u root -p
```

3. Enter password: `root`
4. Execute the following commands:

```sql
CREATE SCHEMA IF NOT EXISTS `doctordb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE SCHEMA IF NOT EXISTS `appointmentsdb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE SCHEMA IF NOT EXISTS `medical` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

GRANT ALL PRIVILEGES ON doctordb.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON appointmentsdb.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON medical.* TO 'root'@'localhost';
FLUSH PRIVILEGES;

-- Verify schemas
SHOW DATABASES;
```

5. Exit MySQL: `exit`

## Database Configuration Summary

### Authentication Service (auth-service)
- **Schema**: `doctordb`
- **Table**: `users`
- **Connection**: `jdbc:mysql://localhost:3306/doctordb`
- **Username**: `root`
- **Password**: `root`

### Appointment Service (appointment-service)
- **Schema**: `appointmentsdb`
- **Table**: `appointments`
- **Connection**: `jdbc:mysql://localhost:3306/appointmentsdb`
- **Username**: `root`
- **Password**: `root`

### Prescription Service (prescription-service)
- **Schema**: `medical`
- **Tables**: `prescriptions`, `medications`
- **Connection**: `jdbc:mysql://localhost:3306/medical`
- **Username**: `root`
- **Password**: `root`

## Running the Application

### Step 1: Start MySQL Server

Ensure MySQL is running:
- **Windows**: Check Services or MySQL Workbench connection
- **Linux/Mac**: `sudo systemctl start mysql` or `brew services start mysql`

### Step 2: Start Eureka Server

```bash
cd eureka-server
mvn clean install
mvn spring-boot:run
```

Wait for: "Started EurekaServerApplication"

### Step 3: Start API Gateway

```bash
cd api-gateway
mvn clean install
mvn spring-boot:run
```

Wait for: "Started ApiGatewayApplication"

### Step 4: Start Authentication Service

```bash
cd auth-service
mvn clean install
mvn spring-boot:run
```

**Watch the console** - You should see:
- "Started AuthServiceApplication"
- Hibernate creating the `users` table in `doctordb`
- SQL logs showing table creation

### Step 5: Start Appointment Service

```bash
cd appointment-service
mvn clean install
mvn spring-boot:run
```

**Watch the console** - You should see:
- "Started AppointmentServiceApplication"
- Hibernate creating the `appointments` table in `appointmentsdb`

### Step 6: Start Prescription Service

```bash
cd prescription-service
mvn clean install
mvn spring-boot:run
```

**Watch the console** - You should see:
- "Started PrescriptionServiceApplication"
- Hibernate creating `prescriptions` and `medications` tables in `medical`

### Step 7: Start Angular Frontend

```bash
cd frontend
npm install
ng serve
```

## Verifying Database Setup

### Check Tables in MySQL Workbench

1. Expand each schema in the left sidebar
2. Expand "Tables" under each schema
3. You should see:
   - **doctordb** → `users` table
   - **appointmentsdb** → `appointments` table
   - **medical** → `prescriptions` and `medications` tables

### Check Table Structure

Right-click on any table → **Select Rows - Limit 1000** to see the data structure.

## Troubleshooting

### Error: "Access denied for user 'root'@'localhost'"

**Solution**: 
1. Check MySQL root password is `root`
2. Or update password in `application.yml` files
3. Verify MySQL server is running

### Error: "Unknown database 'doctordb'"

**Solution**:
1. The schema will be auto-created if you use `createDatabaseIfNotExist=true` in the connection URL
2. Or manually create schemas using the SQL script above

### Error: "Table doesn't exist"

**Solution**:
1. Check `ddl-auto: update` is set in `application.yml`
2. Restart the service - Hibernate will create tables on startup
3. Check MySQL connection is successful

### Error: "Connection refused"

**Solution**:
1. Verify MySQL server is running
2. Check MySQL is listening on port 3306
3. Verify firewall settings allow connections

### Error: "Public Key Retrieval is not allowed"

**Solution**: 
The connection URL already includes `allowPublicKeyRetrieval=true`, but if you still see this:
1. Update MySQL user password: `ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'root';`
2. Or use MySQL 8.0+ with the connection string provided

## Testing the Setup

### Test 1: Register a User

1. Open browser: http://localhost:4200/register
2. Register a patient or doctor
3. Check MySQL Workbench → `doctordb.users` table
4. You should see a new user record

### Test 2: Book an Appointment

1. Login as patient
2. Book an appointment
3. Check MySQL Workbench → `appointmentsdb.appointments` table
4. You should see a new appointment record

### Test 3: Create Prescription

1. Login as doctor
2. Accept an appointment
3. Create a prescription
4. Check MySQL Workbench → `medical.prescriptions` and `medical.medications` tables
5. You should see new records

## Quick Reference

### Connection Strings

- **Auth Service**: `jdbc:mysql://localhost:3306/doctordb?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true`
- **Appointment Service**: `jdbc:mysql://localhost:3306/appointmentsdb?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true`
- **Prescription Service**: `jdbc:mysql://localhost:3306/medical?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true`

### Credentials

- **Username**: `root`
- **Password**: `root`
- **Port**: `3306`

## Next Steps

After setting up the databases:

1. ✅ All schemas created
2. ✅ All services started
3. ✅ Tables auto-created by Hibernate
4. ✅ Frontend running
5. ✅ Test registration and login
6. ✅ Test appointment booking
7. ✅ Test prescription creation

Your E-Health microservices application is now ready to use!

