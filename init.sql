-- Create a table (like creating a spreadsheet)
CREATE TABLE household_products (
    id SERIAL PRIMARY KEY,        -- Auto-incrementing ID
    name VARCHAR(255) NOT NULL,   -- Product name (required)
    category VARCHAR(100),        -- Category (optional)
    price DECIMAL(10, 2),         -- Price with 2 decimals
    quantity INTEGER,             -- How many in stock
    description TEXT              -- Long text description
);

-- Insert sample data
INSERT INTO household_products (name, category, price, quantity)
VALUES ('Dish Soap', 'Cleaning', 3.99, 15);