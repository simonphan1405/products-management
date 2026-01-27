# Simple Household Products API 🏠

A beginner-friendly Python FastAPI application for learning backend development.

## 📖 What You'll Learn

This simple app teaches you:

1. **How to create a REST API** - GET, POST, PUT, DELETE
2. **How to connect to a database** - PostgreSQL queries
3. **How HTTP works** - Request and Response
4. **Basic error handling** - 404 errors, validation

## 🚀 Quick Start with Docker

### Step 1: Start the services
```bash
docker-compose up --build
```

### Step 2: Test the API

Open your browser and visit:
- **Home page**: http://localhost:8000/
- **API Docs**: http://localhost:8000/docs (Interactive documentation!)
- **Get all products**: http://localhost:8000/api/products

## 📚 Understanding the Code

### File Structure
```
simple-backend/
├── main.py              # Your main application file
├── requirements.txt     # Python packages needed
└── Dockerfile          # Instructions to build container
```

### main.py Breakdown

```python
# 1. Import libraries
from fastapi import FastAPI, HTTPException
import psycopg2

# 2. Create the app
app = FastAPI()

# 3. Define endpoints
@app.get("/api/products")
def get_all_products():
    # Connect to database
    # Query data
    # Return results
```

## 🔍 API Endpoints Explained

### 1. GET /api/products
**What it does**: Gets all products from database

**Try it**:
```bash
curl http://localhost:8000/api/products
```

**Code**:
```python
@app.get("/api/products")
def get_all_products():
    conn = get_db()                          # Connect to database
    cursor = conn.cursor()                   # Create cursor
    cursor.execute("SELECT * FROM ...")      # Run SQL query
    products = cursor.fetchall()             # Get results
    cursor.close()                           # Close cursor
    conn.close()                             # Close connection
    return products                          # Return data
```

### 2. GET /api/products/{id}
**What it does**: Gets one specific product

**Try it**:
```bash
curl http://localhost:8000/api/products/1
```

### 3. POST /api/products
**What it does**: Creates a new product

**Try it**:
```bash
curl -X POST http://localhost:8000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Hand Soap",
    "category": "Cleaning",
    "price": 2.99,
    "quantity": 10,
    "description": "Lavender scented"
  }'
```

### 4. PUT /api/products/{id}
**What it does**: Updates an existing product

**Try it**:
```bash
curl -X PUT http://localhost:8000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name",
    "category": "Cleaning",
    "price": 3.99,
    "quantity": 5,
    "description": "Updated description"
  }'
```

### 5. DELETE /api/products/{id}
**What it does**: Deletes a product

**Try it**:
```bash
curl -X DELETE http://localhost:8000/api/products/1
```

## 🎯 Key Concepts Explained

### 1. What is FastAPI?
FastAPI is a modern Python framework for building APIs. It's:
- **Fast** to write code
- **Fast** in performance
- **Easy** to learn

### 2. What is an API Endpoint?
An endpoint is a URL that does something:
```
GET /api/products      ← This is an endpoint
POST /api/products     ← This is another endpoint
```

### 3. HTTP Methods
- **GET** = Read data
- **POST** = Create new data
- **PUT** = Update existing data
- **DELETE** = Delete data

### 4. Database Connection Flow
```
1. Connect to database     → get_db()
2. Create cursor           → cursor = conn.cursor()
3. Execute SQL             → cursor.execute("SELECT ...")
4. Get results             → cursor.fetchall()
5. Close cursor            → cursor.close()
6. Close connection        → conn.close()
```

### 5. Pydantic Models
These define the data structure:
```python
class Product(BaseModel):
    name: str           # Must be text
    price: float        # Must be number
    quantity: int       # Must be integer
```

## 🔧 Testing Your API

### Using the Browser
Visit http://localhost:8000/docs to see **interactive documentation**!
You can test all endpoints directly from your browser.

### Using curl (Command Line)
```bash
# Get all products
curl http://localhost:8000/api/products

# Get one product
curl http://localhost:8000/api/products/1

# Create product
curl -X POST http://localhost:8000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","category":"Test","price":1.0,"quantity":1}'
```

### Using Python
```python
import requests

# Get all products
response = requests.get("http://localhost:8000/api/products")
print(response.json())

# Create product
new_product = {
    "name": "Test Product",
    "category": "Test",
    "price": 9.99,
    "quantity": 5
}
response = requests.post("http://localhost:8000/api/products", json=new_product)
print(response.json())
```

## 💡 Common Questions

**Q: What is psycopg2?**
A: It's a library that lets Python talk to PostgreSQL database.

**Q: What does cursor.execute() do?**
A: It runs SQL commands on the database.

**Q: What is RealDictCursor?**
A: It returns results as dictionaries (key-value pairs) instead of tuples.

**Q: What is HTTPException?**
A: It's how we return error messages (like 404 Not Found).

**Q: Why use Pydantic models?**
A: They automatically validate data and show what fields are required.

## 🐛 Troubleshooting

**Error: "Connection refused"**
- Make sure PostgreSQL container is running
- Check database URL is correct

**Error: "Module not found"**
- Make sure you installed requirements: `pip install -r requirements.txt`

**Error: "Port already in use"**
- Stop other services using port 8000
- Or change the port in docker-compose.yml

## 📈 Next Steps

Once you understand this simple app, try:

1. ✅ Add a new field to products (like "brand")
2. ✅ Create a new endpoint (like search by name)
3. ✅ Add input validation (price must be > 0)
4. ✅ Add pagination (limit results to 10 per page)
5. ✅ Add authentication (require login)

## 📚 Learning Resources

- **FastAPI Docs**: https://fastapi.tiangolo.com/
- **PostgreSQL Tutorial**: https://www.postgresqltutorial.com/
- **HTTP Methods**: https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods
- **SQL Basics**: https://www.w3schools.com/sql/

---

**Happy Learning! 🎉**

If you have questions, check the code comments in `main.py` - every function is explained!
