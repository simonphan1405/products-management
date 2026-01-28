import React, { useState, useEffect } from "react";

/**
 * ProductForm - Controlled Component
 *
 * A form for adding or editing products
 * This is a "controlled" component - React controls all input values via state
 *
 * Props:
 * - product: Optional product object for editing (null for adding new)
 * - onSubmit: Function to call when form is submitted
 * - onCancel: Function to call when cancel button is clicked
 */
function ProductForm({ product = null, onSubmit, onCancel }) {
  // STATE - Form fields controlled by React
  // Each input field has its own state
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState("");

  // EFFECT - Populate form when editing existing product
  // This runs when the 'product' prop changes
  useEffect(() => {
    if (product) {
      setName(product.name || "");
      setCategory(product.category || "");
      setPrice(product.price?.toString() || "");
      setQuantity(product.quantity?.toString() || "");
    }
  }, [product]); // Dependency: runs when 'product' changes

  // FORM VALIDATION
  const validateForm = () => {
    if (!name.trim()) {
      setError("Product name is required");
      return false;
    }
    if (!category.trim()) {
      setError("Category is required");
      return false;
    }
    if (!price || parseFloat(price) <= 0) {
      setError("Price must be greater than 0");
      return false;
    }
    if (!quantity || parseInt(quantity) < 0) {
      setError("Quantity cannot be negative");
      return false;
    }
    setError("");
    return true;
  };

  // FORM SUBMIT HANDLER
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload

    if (!validateForm()) {
      return;
    }

    // Prepare data to send
    const productData = {
      name: name.trim(),
      category: category.trim(),
      price: parseFloat(price),
      quantity: parseInt(quantity),
    };

    // Call parent's submit function
    onSubmit(productData);

    // Reset form if we're adding a new product
    if (!product) {
      resetForm();
    }
  };

  // RESET FORM
  const resetForm = () => {
    setName("");
    setCategory("");
    setPrice("");
    setQuantity("");
    setError("");
  };

  // CANCEL HANDLER
  const handleCancel = () => {
    resetForm();
    onCancel();
  };

  // Inline styles
  const styles = {
    form: {
      backgroundColor: "white",
      borderRadius: "12px",
      padding: "30px",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      marginBottom: "20px",
    },
    title: {
      fontSize: "24px",
      fontWeight: "bold",
      color: "#2d3748",
      marginBottom: "20px",
    },
    row: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "15px",
    },
    actions: {
      display: "flex",
      gap: "10px",
      justifyContent: "flex-end",
      marginTop: "20px",
    },
  };

  return (
    <div style={styles.form}>
      <h2 style={styles.title}>
        {product ? "✏️ Edit Product" : "➕ Add New Product"}
      </h2>

      <form onSubmit={handleSubmit}>
        {/* Product Name */}
        <div>
          <label htmlFor="name">Product Name *</label>
          <input
            id="name"
            type="text"
            placeholder="e.g., Dish Soap"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select a category</option>
            <option value="Cleaning">Cleaning</option>
            <option value="Kitchen">Kitchen</option>
            <option value="Bathroom">Bathroom</option>
            <option value="Laundry">Laundry</option>
            <option value="Food">Food</option>
            <option value="Beverages">Beverages</option>
            <option value="Personal Care">Personal Care</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Price and Quantity Row */}
        <div style={styles.row}>
          <div>
            <label htmlFor="price">Price ($) *</label>
            <input
              id="price"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="quantity">Quantity *</label>
            <input
              id="quantity"
              type="number"
              min="0"
              placeholder="0"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Error Message */}
        {error && <div className="error">⚠️ {error}</div>}

        {/* Action Buttons */}
        <div style={styles.actions}>
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
          <button type="submit" className="primary">
            {product ? "Update Product" : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
