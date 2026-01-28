import React, { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./services/api";

/**
 * App - Main Component (Container Component)
 *
 * This is the "brain" of the application
 * It manages:
 * - State (data)
 * - Side effects (API calls)
 * - Business logic
 *
 * Component Architecture:
 * - App (this file) = Container component (manages state and logic)
 * - ProductCard = Presentational component (displays data)
 * - ProductForm = Controlled component (handles user input)
 */
function App() {
  // STATE MANAGEMENT
  // Think of state as the "memory" of your component
  const [products, setProducts] = useState([]); // List of all products
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error messages
  const [showForm, setShowForm] = useState(false); // Show/hide form
  const [editingProduct, setEditingProduct] = useState(null); // Product being edited

  // SIDE EFFECTS - useEffect Hook
  // This runs when the component first mounts (loads)
  // The empty dependency array [] means "run once on mount"
  useEffect(() => {
    loadProducts();
  }, []); // Empty array = run only once when component mounts

  // FUNCTIONS - Business Logic

  /**
   * Load all products from the backend
   * This is an async function because it waits for the API response
   */
  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllProducts();
      setProducts(data);
    } catch (err) {
      setError(
        "Failed to load products. Make sure the backend is running on http://localhost:8000",
      );
      console.error("Error loading products:", err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle form submission (for both add and edit)
   */
  const handleSubmit = async (productData) => {
    try {
      if (editingProduct) {
        // UPDATE existing product
        await updateProduct(editingProduct.id, productData);
        setEditingProduct(null);
      } else {
        // CREATE new product
        await createProduct(productData);
      }

      // Reload products to show the changes
      await loadProducts();

      // Hide the form
      setShowForm(false);
    } catch (err) {
      setError("Failed to save product. Please try again.");
      console.error("Error saving product:", err);
    }
  };

  /**
   * Handle edit button click
   */
  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  /**
   * Handle delete button click
   */
  const handleDelete = async (id) => {
    // Confirm before deleting
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await deleteProduct(id);
      // Reload products after deletion
      await loadProducts();
    } catch (err) {
      setError("Failed to delete product. Please try again.");
      console.error("Error deleting product:", err);
    }
  };

  /**
   * Handle cancel button in form
   */
  const handleCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  /**
   * Handle "Add New Product" button click
   */
  const handleAddNew = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  // RENDER - What to display
  // This is what React will show on the screen

  // Inline styles
  const styles = {
    container: {
      maxWidth: "1200px",
      width: "100%",
      padding: "20px",
    },
    header: {
      backgroundColor: "white",
      borderRadius: "12px",
      padding: "30px",
      marginBottom: "20px",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    title: {
      fontSize: "32px",
      fontWeight: "bold",
      color: "#2d3748",
      margin: 0,
    },
    subtitle: {
      fontSize: "16px",
      color: "#718096",
      marginTop: "5px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
      gap: "20px",
      marginTop: "20px",
    },
    loading: {
      textAlign: "center",
      padding: "40px",
      fontSize: "18px",
      color: "white",
      backgroundColor: "rgba(255, 255, 255, 0.1)",
      borderRadius: "12px",
    },
    error: {
      backgroundColor: "#fed7d7",
      color: "#c53030",
      padding: "15px",
      borderRadius: "8px",
      marginBottom: "20px",
      border: "1px solid #fc8181",
    },
    emptyState: {
      textAlign: "center",
      padding: "60px 20px",
      backgroundColor: "rgba(255, 255, 255, 0.1)",
      borderRadius: "12px",
      color: "white",
    },
    emptyIcon: {
      fontSize: "64px",
      marginBottom: "20px",
    },
    emptyText: {
      fontSize: "20px",
      marginBottom: "10px",
    },
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>🏠 Product Manager</h1>
          <p style={styles.subtitle}>Manage your household products</p>
        </div>
        {!showForm && (
          <button className="primary" onClick={handleAddNew}>
            ➕ Add New Product
          </button>
        )}
      </div>

      {/* ERROR MESSAGE */}
      {error && <div style={styles.error}>⚠️ {error}</div>}

      {/* FORM (shown when adding or editing) */}
      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      {/* LOADING STATE */}
      {loading && (
        <div style={styles.loading}>
          <p>⏳ Loading products...</p>
        </div>
      )}

      {/* EMPTY STATE (no products) */}
      {!loading && products.length === 0 && (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>📦</div>
          <p style={styles.emptyText}>No products yet</p>
          <p>Click "Add New Product" to get started!</p>
        </div>
      )}

      {/* PRODUCTS GRID */}
      {!loading && products.length > 0 && (
        <div style={styles.grid}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
