# Job Application Board - Setup Guide

## 🎯 Quick Start

This project can be run in two ways:
1. **Docker** (Recommended for production-like environment)
2. **Local Development** (For development and debugging)

---

## Option 1: Running with Docker

### Prerequisites
- Docker Engine installed
- Docker Compose installed

### Steps

1. **Start all services:**
```bash
cd /home/peter/projects/job-application-board
docker-compose up -d
```

2. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - API Documentation: http://localhost:8080/api/docs

3. **Stop services:**
```bash
docker-compose down
```

### Docker Port Configuration
- **PostgreSQL**: Port 5432 (internal container port)
- **Backend API**: Port 8080
- **Frontend**: Port 3000

---

## Option 2: Local Development

### Backend Setup (Spring Boot)

1. **Install Java 17+ and Maven:**
```bash
# Check Java version
java -version

# Check Maven version
mvn -version
```

2. **Navigate to backend directory:**
```bash
cd /home/peter/projects/job-application-board/backend
```

3. **Start the backend:**
```bash
# Build and run
mvn spring-boot:run
```

The backend will start on:
- **Port**: 8080
- **Database**: PostgreSQL at localhost:5432

### Frontend Setup (React)

1. **Install Node.js 18+:**
```bash
node -v
```

2. **Navigate to frontend directory:**
```bash
cd /home/peter/projects/job-application-board/frontend
```

3. **Install dependencies:**
```bash
npm install
```

4. **Start the frontend:**
```bash
npm start
```

The frontend will start on:
- **Port**: 3000 (default React port)

---

## Database Setup

### PostgreSQL Installation

#### On Linux (Ubuntu/Debian):
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
```

#### On macOS:
```bash
brew install postgresql
brew services start postgresql
```

#### On Windows:
1. Download and install PostgreSQL from https://www.postgresql.org/download/
2. During installation, set a password for the postgres user

### Create Database

```bash
# Connect to PostgreSQL
sudo -u postgres psql

# Create database and user
CREATE DATABASE jobapp_db;
CREATE USER jobapp_user WITH PASSWORD 'jobapp_password';
GRANT ALL PRIVILEGES ON DATABASE jobapp_db TO jobapp_user;

# Connect to database
\c jobapp_db

# Run the initialization script
\i /home/peter/projects/job-application-board/docker/init-db.sql

# Exit
\q
```

---

## Configuration Files

### Backend Configuration

The backend uses these configuration files:

1. **`application.properties`** - Default configuration
   - Database connection
   - Server port (8080)
   - JWT settings
   - Logging configuration

2. **`application.yml`** - Docker-specific configuration
   - Docker profile settings
   - Environment variables

### Frontend Configuration

The frontend reads API URL from environment or default:
- **API URL**: http://localhost:8080/api

---

## Default Configuration

### Database
- **Host**: localhost
- **Port**: 5432
- **Database**: jobapp_db
- **Username**: jobapp_user
- **Password**: jobapp_password

### Application
- **Frontend Port**: 3000
- **Backend Port**: 8080
- **JWT Expiration**: 24 hours

---

## Troubleshooting

### Backend Won't Start

1. **Check Java installation:**
```bash
java -version
```

2. **Check Maven installation:**
```bash
mvn -version
```

3. **Clean and rebuild:**
```bash
mvn clean install
mvn spring-boot:run
```

4. **Check if port 8080 is available:**
```bash
# Linux/Mac
lsof -i :8080

# Windows
netstat -ano | findstr :8080
```

### Frontend Won't Start

1. **Check Node.js installation:**
```bash
node -v
npm -v
```

2. **Clear npm cache:**
```bash
npm cache clean --force
```

3. **Install dependencies again:**
```bash
rm -rf node_modules package-lock.json
npm install
```

4. **Check if port 3000 is available:**
```bash
lsof -i :3000
```

### Database Connection Issues

1. **Check PostgreSQL is running:**
```bash
# Linux/Mac
pg_isready -h localhost -p 5432

# Windows
# Check Services or run:
psql --version
```

2. **Verify database credentials:**
- Check `application.properties` or `application.yml`
- Ensure database exists
- Ensure user has proper permissions

### CORS Errors

If you see CORS errors in the browser console:

1. Ensure backend is running on port 8080
2. Check `CorsConfig.java` configuration
3. Verify frontend is running on port 3000

---

## API Endpoints

### Authentication
```
POST /api/auth/register     - Register new user
POST /api/auth/login        - User login
```

### Applications
```
GET    /api/applications           - Get all applications
GET    /api/applications/{id}      - Get application by ID
POST   /api/applications           - Create new application
PUT    /api/applications/{id}      - Update application
DELETE /api/applications/{id}      - Delete application
```

### Companies
```
GET    /api/companies              - Get all companies
POST   /api/companies              - Create company
PUT    /api/companies/{id}         - Update company
DELETE /api/companies/{id}         - Delete company
```

### Interviews
```
GET    /api/interviews             - Get all interviews
POST   /api/interviews             - Create interview
PUT    /api/interviews/{id}        - Update interview
DELETE /api/interviews/{id}        - Delete interview
```

---

## Development Workflow

1. **Start Database:**
   ```bash
   sudo -u postgres psql
   # Or use pgAdmin
   ```

2. **Start Backend:**
   ```bash
   cd backend
   mvn spring-boot:run
   ```

3. **Start Frontend:**
   ```bash
   cd frontend
   npm start
   ```

4. **Stop Services:**
   ```bash
   # Backend (Ctrl+C)
   cd backend
   mvn clean
   
   # Frontend (Ctrl+C)
   cd frontend
   ```

---

## Next Steps

After setting up the project:

1. **Register a new user:**
   - Go to http://localhost:3000
   - Click "Register" or go directly to login
   - Fill in your details
   - Save the JWT token

2. **Add your first company:**
   - Navigate to Companies page
   - Click "Add Company"
   - Fill in company details

3. **Add your first application:**
   - Navigate to Applications page
   - Click "Add Application"
   - Select company and job details
   - Set initial status

4. **Track your progress:**
   - Use the dashboard to monitor applications
   - Schedule interviews
   - Update statuses as you progress

---

## Support

For issues or questions:
- Check the `README.md` for general information
- Review `PLAN.md` for project roadmap
- Check `PHASE1_COMPLETE.md` for Phase 1 details
