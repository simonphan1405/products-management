# 🚀 Getting Started - Complete Project

You now have a complete full-stack application with:
- ✅ PostgreSQL Database
- ✅ Python FastAPI Backend
- ✅ Vite React Frontend
- ✅ Docker configuration for everything

---

## 📦 What You Have

```
project/
├── simple-backend/          # Python FastAPI (Port 8000)
│   ├── main.py             # API endpoints with comments
│   ├── Dockerfile          # Docker for backend
│   ├── requirements.txt    # Python packages
│   └── README.md           # Backend guide
│
├── simple-frontend/         # Vite React (Port 5173)
│   ├── src/
│   │   ├── App.jsx         # Main component
│   │   ├── components/     # UI components
│   │   └── services/       # API calls
│   ├── Dockerfile          # Docker for frontend
│   ├── package.json        # Node packages
│   └── README.md           # Frontend guide
│
├── init.sql                # Database setup
├── docker-compose-complete.yml  # Run everything together
└── LEARNING_GUIDE.md       # Concepts explained
```

---

## 🎯 Three Ways to Run

### Option 1: Run Everything with Docker (Easiest!)

```bash
# Start all services
docker-compose -f docker-compose-complete.yml up --build

# Access the application:
# - Frontend: http://localhost:5173
# - Backend API: http://localhost:8000
# - API Docs: http://localhost:8000/docs
```

**What happens:**
1. PostgreSQL starts and creates database
2. Backend connects to database
3. Frontend connects to backend
4. You can use the app!

---

### Option 2: Run Backend Only with Docker

```bash
# Start database and backend
docker-compose -f docker-compose-complete.yml up postgres backend

# Then run frontend manually:
cd simple-frontend
npm install
npm run dev
```

---

### Option 3: Run Everything Manually (No Docker)

**1. Start PostgreSQL:**
```bash
# Install PostgreSQL locally
# Then run: psql -U postgres -f init.sql
```

**2. Start Backend:**
```bash
cd simple-backend
pip install -r requirements.txt
uvicorn main:app --reload
```

**3. Start Frontend:**
```bash
cd simple-frontend
npm install
npm run dev
```

---

## 🎓 Learning Path for Beginners

### Week 1: Backend Basics
1. **Read:** `simple-backend/README.md`
2. **Study:** `simple-backend/main.py`
3. **Try:** Visit http://localhost:8000/docs
4. **Exercise:** Add a new endpoint

**Key concepts to learn:**
- What is an API?
- HTTP methods (GET, POST, PUT, DELETE)
- How to query a database
- Request/Response cycle

### Week 2: Frontend Basics
1. **Read:** `simple-frontend/README.md`
2. **Study:** `simple-frontend/src/App.jsx`
3. **Try:** Modify a component
4. **Exercise:** Add a search bar

**Key concepts to learn:**
- What is React?
- Components and Props
- State and useState
- useEffect hook

### Week 3: Integration
1. **Read:** `LEARNING_GUIDE.md`
2. **Study:** How frontend calls backend (api.js)
3. **Try:** Add a new field to products
4. **Exercise:** Add category filter

**Key concepts to learn:**
- How frontend and backend communicate
- API service layer pattern
- Error handling
- Loading states

### Week 4: Docker
1. **Read:** `DOCKERFILE_GUIDE.md`
2. **Study:** Both Dockerfiles
3. **Try:** Build images manually
4. **Exercise:** Modify docker-compose

**Key concepts to learn:**
- What is Docker?
- Containers vs Images
- Docker Compose
- Volumes and ports

---

## 📚 File Explanations

### Backend Files

**main.py** - The heart of the backend
- Defines API endpoints
- Connects to database
- Handles requests

**requirements.txt** - Python dependencies
```
fastapi       # Web framework
uvicorn       # Server
psycopg2      # PostgreSQL driver
pydantic      # Data validation
```

**Dockerfile** - How to containerize backend
- Based on Python 3.11
- Installs dependencies
- Runs uvicorn server

### Frontend Files

**App.jsx** - Main React component
- Manages application state
- Fetches data from API
- Renders other components

**ProductCard.jsx** - Displays one product
- Presentational component
- Receives data via props

**ProductForm.jsx** - Add/Edit form
- Controlled components
- Form validation

**api.js** - API service layer
- Centralizes all fetch calls
- Error handling
- Reusable functions

**Dockerfile** - How to containerize frontend
- Based on Node.js 18
- Installs dependencies
- Runs Vite dev server

### Database Files

**init.sql** - Database initialization
- Creates tables
- Inserts sample data
- Sets up indexes

---

## 🔧 Common Commands

### Docker Commands

```bash
# Start everything
docker-compose -f docker-compose-complete.yml up

# Start in background
docker-compose -f docker-compose-complete.yml up -d

# Stop everything
docker-compose -f docker-compose-complete.yml down

# View logs
docker-compose -f docker-compose-complete.yml logs -f

# Rebuild after code changes
docker-compose -f docker-compose-complete.yml up --build

# Remove everything including data
docker-compose -f docker-compose-complete.yml down -v
```

### Backend Commands

```bash
cd simple-backend

# Install dependencies
pip install -r requirements.txt

# Run development server
uvicorn main:app --reload

# Test API
curl http://localhost:8000/api/products
```

### Frontend Commands

```bash
cd simple-frontend

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🐛 Troubleshooting

### "Port already in use"

```bash
# Find and kill process on port 8000
lsof -ti:8000 | xargs kill -9

# Or use different port
docker run -p 8001:8000 my-backend
```

### "Cannot connect to database"

1. Wait 10 seconds after starting
2. Check database is healthy: `docker-compose ps`
3. View logs: `docker-compose logs postgres`

### "Module not found"

```bash
# Backend
pip install -r requirements.txt

# Frontend
npm install
```

### "CORS error in browser"

Make sure backend has CORS middleware enabled (already included in main.py)

### "Docker build fails"

```bash
# Clean everything
docker system prune -a

# Rebuild
docker-compose up --build
```

---

## ✅ Checklist Before Starting

- [ ] Docker Desktop installed and running
- [ ] Ports 5432, 8000, 5173 are available
- [ ] Downloaded all project files
- [ ] Read LEARNING_GUIDE.md

---

## 🎯 First Steps

1. **Start the application:**
   ```bash
   docker-compose -f docker-compose-complete.yml up --build
   ```

2. **Wait for startup** (about 30 seconds)

3. **Open browser:**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:8000/docs

4. **Try the app:**
   - View products
   - Add a product
   - Edit a product
   - Delete a product

5. **Explore the code:**
   - Open `simple-backend/main.py`
   - Open `simple-frontend/src/App.jsx`
   - Read the comments!

---

## 🌟 What's Next?

After you understand the basics:

1. **Modify the app:**
   - Add a "brand" field
   - Add search functionality
   - Add category filter
   - Add sorting

2. **Learn more:**
   - Read official React docs
   - Read FastAPI docs
   - Learn SQL queries
   - Study Docker

3. **Build your own:**
   - Todo list app
   - Blog app
   - E-commerce app
   - Whatever you want!

---

## 💡 Learning Tips

1. **Start with frontend** if you know JavaScript
2. **Start with backend** if you know Python
3. **Read error messages** - they're helpful!
4. **Use console.log** and **print()** everywhere
5. **Change one thing at a time**
6. **Google errors** - you're not the first!
7. **Ask questions** - there are no stupid questions

---

## 📖 Additional Resources

### Backend
- FastAPI Tutorial: https://fastapi.tiangolo.com/tutorial/
- PostgreSQL Tutorial: https://www.postgresqltutorial.com/
- Python Basics: https://docs.python.org/3/tutorial/

### Frontend
- React Tutorial: https://react.dev/learn
- JavaScript Guide: https://javascript.info/
- Vite Guide: https://vitejs.dev/guide/

### Docker
- Docker Tutorial: https://docs.docker.com/get-started/
- Docker Compose: https://docs.docker.com/compose/

---

## 🎉 You're Ready!

Start with:
```bash
docker-compose -f docker-compose-complete.yml up --build
```

Then visit http://localhost:5173 and see your app running!

**Happy coding! 🚀**
