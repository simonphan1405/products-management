# Household Products Manager

A full-stack application for managing household products inventory using Docker, PostgreSQL, FastAPI (Python), and React (Vite).

## 🏗️ Architecture Overview

This project demonstrates clean architecture principles:

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                      │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Components (UI Layer)                           │   │
│  │  - ProductList.jsx (displays products)           │   │
│  │  - ProductForm.jsx (add/edit form)               │   │
│  │  - App.jsx (container component)                 │   │
│  └─────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Services (API Layer)                            │   │
│  │  - api.js (centralized API calls)                │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          ↕ HTTP Requests
┌─────────────────────────────────────────────────────────┐
│                  Backend (FastAPI)                       │
│  ┌─────────────────────────────────────────────────┐   │
│  │  API Endpoints (Routes)                          │   │
│  │  - GET /api/products                             │   │
│  │  - POST /api/products                            │   │
│  │  - PUT /api/products/{id}                        │   │
│  │  - DELETE /api/products/{id}                     │   │
│  └─────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Database Layer                                   │   │
│  │  - Connection management                          │   │
│  │  - SQL queries                                    │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          ↕ SQL Queries
┌─────────────────────────────────────────────────────────┐
│                Database (PostgreSQL)                     │
│  - household_products table                              │
│  - Sample data pre-loaded                                │
└─────────────────────────────────────────────────────────┘
```

## 🚀 Getting Started

### Prerequisites

- Docker and Docker Compose installed
- No other services running on ports 5432, 8000, or 5173

### Quick Start

1. **Clone or navigate to the project directory**

2. **Start all services**:
   ```bash
   docker-compose up --build
   ```

3. **Access the application**:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

4. **Stop the services**:
   ```bash
   docker-compose down
   ```

5. **Stop and remove all data**:
   ```bash
   docker-compose down -v
   ```

## 📁 Project Structure

```
.
├── docker-compose.yml          # Orchestrates all services
├── init.sql                    # Database initialization script
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── main.py                 # FastAPI application
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx            # React entry point
        ├── App.jsx             # Main container component
        ├── index.css           # Global styles
        ├── services/
        │   └── api.js          # API service layer
        └── components/
            ├── ProductList.jsx # Product list component
            └── ProductForm.jsx # Add/Edit form component
```

## 🎯 Key Concepts Demonstrated

### 1. **Clean Architecture**
   - Separation of concerns (UI, Business Logic, Data)
   - Service layer pattern for API calls
   - Container/Presentational component pattern

### 2. **React Best Practices**
   - Controlled components for forms
   - Props and state management
   - useEffect for side effects
   - Component composition

### 3. **API Design**
   - RESTful endpoints
   - Proper HTTP methods (GET, POST, PUT, DELETE)
   - Request/response validation with Pydantic
   - Error handling

### 4. **Docker Compose**
   - Multi-container orchestration
   - Service dependencies
   - Volume management
   - Health checks

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products (optional: ?category=X) |
| GET | `/api/products/{id}` | Get single product |
| POST | `/api/products` | Create new product |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |
| GET | `/api/categories` | Get all categories |

## 💡 Learning Points

### For React Development:
1. **Component Architecture**: See how App.jsx manages state while ProductList and ProductForm remain presentational
2. **API Service Layer**: Check `services/api.js` for centralized API call management
3. **State Management**: Observe useState and useEffect hooks in action
4. **Form Handling**: ProductForm shows controlled components pattern

### For Backend Development:
1. **FastAPI Structure**: Clean endpoint organization in main.py
2. **Database Connections**: Context manager pattern for safe connection handling
3. **Request Validation**: Pydantic models ensure data integrity
4. **Error Handling**: Proper HTTP status codes and error messages

### For DevOps:
1. **Docker Compose**: Service orchestration with dependencies
2. **Volume Management**: Persistent PostgreSQL data
3. **Health Checks**: Ensuring services start in correct order
4. **Hot Reloading**: Development experience with live code updates

## 🎨 Features

- ✅ Full CRUD operations (Create, Read, Update, Delete)
- ✅ Category filtering
- ✅ Responsive design
- ✅ Error handling and loading states
- ✅ Form validation
- ✅ Pre-populated sample data

## 🔍 Troubleshooting

**Port already in use:**
```bash
# Find and kill process using port 5173 (or 8000, 5432)
lsof -ti:5173 | xargs kill -9
```

**Database connection issues:**
```bash
# Check if PostgreSQL container is healthy
docker-compose ps

# View logs
docker-compose logs postgres
```

**Frontend not connecting to backend:**
- Ensure backend is running on port 8000
- Check CORS settings in backend/main.py
- Verify VITE_API_URL in docker-compose.yml

## 📚 Next Steps to Learn More

1. **Add authentication**: Implement JWT tokens
2. **Add search functionality**: Full-text search
3. **Implement pagination**: Handle large datasets
4. **Add image uploads**: Store product images
5. **Write tests**: Unit and integration tests
6. **Deploy to cloud**: AWS, GCP, or Azure

## 📝 Notes

- The database is pre-populated with sample household products
- All data persists in a Docker volume
- Hot reloading is enabled for both frontend and backend during development
