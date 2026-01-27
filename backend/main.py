"""
Simple Household Products API
A beginner-friendly FastAPI application

This app demonstrates:
1. Basic API endpoints (GET, POST, PUT, DELETE)
2. Database connection with PostgreSQL
3. Simple error handling
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import psycopg2
from psycopg2.extras import RealDictCursor
import os

# Create the FastAPI application
app = FastAPI(title="Simple Household Products API")

# Enable CORS so React can call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins (for development)
    allow_methods=["*"],   # Allow all methods (GET, POST, etc.)
    allow_headers=["*"],   # Allow all headers
)

# Database connection string
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://admin:admin123@postgres:5432/household_products")


# === Database Helper Function ===
def get_db():
    """
    Create and return a database connection
    This is a simple helper function to connect to PostgreSQL
    """
    conn = psycopg2.connect(DATABASE_URL)
    return conn


# === Data Models ===
# These models define what data structure we expect

class Product(BaseModel):
    """Model for a product - used when creating/updating"""
    name: str
    category: str
    price: float
    quantity: int
    description: Optional[str] = None


# === API ENDPOINTS ===

@app.get("/")
def home():
    """
    Home endpoint - just to check if API is running
    Try: http://localhost:8000/
    """
    return {"message": "Welcome to Household Products API!"}


@app.get("/api/products")
def get_all_products():
    """
    Get all products from database
    Try: http://localhost:8000/api/products
    """
    # Connect to database
    conn = get_db()
    cursor = conn.cursor(cursor_factory=RealDictCursor)
    
    # Execute SQL query
    cursor.execute("SELECT * FROM household_products ORDER BY id")
    products = cursor.fetchall()
    
    # Close connection
    cursor.close()
    conn.close()
    
    return products


@app.get("/api/products/{product_id}")
def get_one_product(product_id: int):
    """
    Get a single product by ID
    Try: http://localhost:8000/api/products/1
    """
    conn = get_db()
    cursor = conn.cursor(cursor_factory=RealDictCursor)
    
    # Query for specific product
    cursor.execute("SELECT * FROM household_products WHERE id = %s", (product_id,))
    product = cursor.fetchone()
    
    cursor.close()
    conn.close()
    
    # If product not found, return error
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    return product


@app.post("/api/products")
def create_product(product: Product):
    """
    Create a new product
    Requires: name, category, price, quantity
    Optional: description
    """
    conn = get_db()
    cursor = conn.cursor(cursor_factory=RealDictCursor)
    
    # Insert new product into database
    cursor.execute(
        """
        INSERT INTO household_products (name, category, price, quantity, description)
        VALUES (%s, %s, %s, %s, %s)
        RETURNING *
        """,
        (product.name, product.category, product.price, product.quantity, product.description)
    )
    
    # Get the newly created product
    new_product = cursor.fetchone()
    
    # Save changes to database
    conn.commit()
    
    cursor.close()
    conn.close()
    
    return new_product


@app.put("/api/products/{product_id}")
def update_product(product_id: int, product: Product):
    """
    Update an existing product
    You must provide all fields: name, category, price, quantity
    """
    conn = get_db()
    cursor = conn.cursor(cursor_factory=RealDictCursor)
    
    # Update the product
    cursor.execute(
        """
        UPDATE household_products 
        SET name = %s, category = %s, price = %s, quantity = %s, description = %s
        WHERE id = %s
        RETURNING *
        """,
        (product.name, product.category, product.price, product.quantity, product.description, product_id)
    )
    
    updated_product = cursor.fetchone()
    
    # If no product was updated, it doesn't exist
    if not updated_product:
        cursor.close()
        conn.close()
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Save changes
    conn.commit()
    
    cursor.close()
    conn.close()
    
    return updated_product


@app.delete("/api/products/{product_id}")
def delete_product(product_id: int):
    """
    Delete a product by ID
    """
    conn = get_db()
    cursor = conn.cursor()
    
    # Delete the product
    cursor.execute("DELETE FROM household_products WHERE id = %s RETURNING id", (product_id,))
    deleted = cursor.fetchone()
    
    # If nothing was deleted, product didn't exist
    if not deleted:
        cursor.close()
        conn.close()
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Save changes
    conn.commit()
    
    cursor.close()
    conn.close()
    
    return {"message": "Product deleted successfully", "id": deleted[0]}


@app.get("/api/categories")
def get_categories():
    """
    Get list of all unique categories
    Try: http://localhost:8000/api/categories
    """
    conn = get_db()
    cursor = conn.cursor(cursor_factory=RealDictCursor)
    
    # Get unique categories
    cursor.execute("SELECT DISTINCT category FROM household_products ORDER BY category")
    result = cursor.fetchall()
    
    cursor.close()
    conn.close()
    
    # Extract just the category names
    categories = [row['category'] for row in result]
    
    return {"categories": categories}


# === Run Instructions ===
"""
To run this app directly (without Docker):

1. Install dependencies:
   pip install fastapi uvicorn psycopg2-binary

2. Make sure PostgreSQL is running

3. Run the app:
   uvicorn main:app --reload

4. Open browser:
   http://localhost:8000/docs  (to see interactive API documentation)
"""
