# Job Application Board

A full-stack job application board application with React frontend, Spring Boot backend, and PostgreSQL database.

## Architecture

- **Frontend**: React + Vite + Tailwind CSS (served via nginx on port 8100)
- **Backend**: Spring Boot REST API (running on port 8090)
- **Database**: PostgreSQL (running on port 5433)

## Accessing the Application

### Frontend
The frontend is accessible via the container's internal IP:
- **URL**: `http://172.19.0.4/`

### Backend API
The backend API is accessible on port 8090:
- **Health Check**: `http://127.0.0.1:8090/actuator/health`
- **API Base**: `http://127.0.0.1:8090/api`

### Database
PostgreSQL is running on port 5433:
- **Host**: `postgres` (Docker service name)
- **Port**: `5433`
- **Database**: `jobapp_db`
- **User**: `jobapp_user`
- **Password**: `jobapp_password`

## Notes

- The frontend uses Tailwind CSS via CDN for styling
- JWT authentication is implemented for API access
- The application is containerized using Docker Compose

## Development

To start the application:

```bash
cd /home/peter/projects/job-application-board
docker compose up -d
```

To stop the application:

```bash
docker compose down
```

## Troubleshooting

If you're unable to access the frontend via `http://127.0.0.1:8100`, try accessing it via the container's internal IP: `http://172.19.0.4/`

The issue is caused by the `no_proxy` environment variable which includes `127.0.0.1`.
