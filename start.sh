#!/bin/bash

# Job Application Board - Quick Start Script

echo "========================================"
echo "  Job Application Management Board"
echo "========================================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker and Docker Compose are installed"
echo ""

# Check if project directory exists
if [ ! -d "backend" ] || [ ! -d "frontend" ]; then
    echo "❌ Project files not found. Please make sure you're in the correct directory."
    exit 1
fi

echo "Starting services with Docker Compose..."
echo ""

# Bring down existing containers
echo "Stopping existing containers..."
docker-compose down -v 2>/dev/null || true
echo "✅ Cleaned up existing containers"
echo ""

# Start all services
echo "Starting PostgreSQL, Backend, and Frontend..."
docker-compose up -d

# Wait for services to be ready
echo "Waiting for services to start..."
sleep 10

echo ""
echo "========================================"
echo "  Services Started Successfully!"
echo "========================================"
echo ""
echo "📌 Frontend: http://localhost:3000"
echo "📌 Backend API: http://localhost:8080"
echo "📌 API Docs: http://localhost:8080/api/docs"
echo ""
echo "📌 Database: PostgreSQL (port 5432)"
echo "   - User: jobapp_user"
echo "   - Password: jobapp_password"
echo ""
echo "📝 To stop services: docker-compose down"
echo "📝 To restart services: docker-compose restart"
echo "📝 To view logs: docker-compose logs -f"
echo ""
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Open http://localhost:3000 in your browser"
echo "2. Register a new account"
echo "3. Start tracking your job applications!"
echo ""
