# 🏠 Household Products Management System

## 📋 Overview

This is a learning project designed to practice containerized application development with Docker Compose. It implements a simple household products management system with a complete CRUD (Create, Read, Update, Delete) API and a React-based frontend interface.

## 🏗️ Architecture

The project consists of three main containerized services:

```
┌─────────────────┐      ┌─────────────────┐      ┌─────────────────┐
│   React + Vite  │ ───▶ │  FastAPI Server │ ───▶ │   PostgreSQL    │
│   (Frontend)    │      │   (Backend)     │      │   (Database)    │
│   Port: 5173    │      │   Port: 8000    │      │   Port: 5432    │
└─────────────────┘      └─────────────────┘      └─────────────────┘
```

### Services

1. **PostgreSQL Database** (`postgres`)
   - Image: `postgres:16-alpine`
   - Database: `household_products`
   - Stores product information (name, category, price, quantity, description)
   - Automatically initializes with schema from `init.sql`
   - Includes health checks for service reliability

2. **FastAPI Backend** (`backend`)
   - Python-based REST API server
   - Provides full CRUD operations for household products
   - Built-in interactive API documentation (Swagger UI)
   - CORS-enabled for local development
   - Auto-reload on code changes

3. **Vite + React Frontend** (`frontend`)
   - Modern React application with Vite build tool
   - Fast development server with hot module replacement
   - Connects to backend API for data management

## 🚀 Getting Started

### Prerequisites

- Docker Desktop installed and running
- Docker Compose v2.0 or higher

### Installation & Running

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd products-management
   ```

2. **Start all services**

   ```bash
   docker-compose up -d
   ```

3. **Access the applications**
   - **Frontend**: http://localhost:5173
   - **Backend API**: http://localhost:8000
   - **API Documentation**: http://localhost:8000/docs

4. **Stop all services**

   ```bash
   docker-compose down
   ```

5. **Stop and remove all data**
   ```bash
   docker-compose down -v
   ```

## 📁 Project Structure

```
products-management/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt     # Python dependencies
│   └── Dockerfile           # Backend container configuration
├── frontend/
│   ├── src/                 # React source code
│   ├── package.json         # Node dependencies
│   └── Dockerfile           # Frontend container configuration
├── init.sql                 # Database initialization script
├── docker-compose.yml       # Service orchestration
└── README.md                # This file
```

## 🔧 Technical Details

### Database Schema

```sql
household_products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    price DECIMAL(10, 2),
    quantity INTEGER,
    description TEXT
)
```

### API Endpoints

| Method | Endpoint             | Description           |
| ------ | -------------------- | --------------------- |
| GET    | `/`                  | Welcome message       |
| GET    | `/api/products`      | Get all products      |
| GET    | `/api/products/{id}` | Get product by ID     |
| POST   | `/api/products`      | Create new product    |
| PUT    | `/api/products/{id}` | Update product        |
| DELETE | `/api/products/{id}` | Delete product        |
| GET    | `/api/categories`    | Get unique categories |

### Environment Variables

#### Backend

- `DATABASE_URL`: PostgreSQL connection string

#### Frontend

- `VITE_API_URL`: Backend API URL (default: `http://localhost:8000`)

#### Database

- `POSTGRES_USER`: Database username (default: `admin`)
- `POSTGRES_PASSWORD`: Database password (default: `admin123`)
- `POSTGRES_DB`: Database name (default: `household_products`)

## 🎯 Learning Objectives

This project demonstrates:

- ✅ **Docker Compose** multi-container orchestration
- ✅ **Service dependencies** and health checks
- ✅ **Volume mounting** for data persistence and live reloading
- ✅ **Network communication** between containers
- ✅ **PostgreSQL** database setup and initialization
- ✅ **FastAPI** RESTful API development
- ✅ **React + Vite** modern frontend development
- ✅ **Environment configuration** for containerized apps
- ✅ **CORS handling** in web applications

## 🛠️ Development

### Viewing Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

### Rebuilding After Changes

```bash
# Rebuild specific service
docker-compose up -d --build backend

# Rebuild all services
docker-compose up -d --build
```

### Accessing Database

```bash
# Connect to PostgreSQL container
docker exec -it household_db psql -U admin -d household_products

# Run SQL queries
SELECT * FROM household_products;
```

## 📝 Notes

- This is a **practice/learning project** focused on Docker Compose and containerization concepts
- The setup uses development configurations (auto-reload, CORS `*`, etc.)
- Database credentials are simplified for local development
- For production use, implement proper security measures, environment management, and optimization

## 🤝 Contributing

This is a personal practice project, but suggestions and improvements are welcome!

## 📄 License

This project is for educational purposes.
