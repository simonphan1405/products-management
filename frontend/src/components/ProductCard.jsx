import React from "react";

/**
 * ProductCard - Presentational Component
 *
 * Displays a single product with its information
 * This is a "dumb" component - it only displays what it's given via props
 *
 * Props:
 * - product: Object containing product data (id, name, category, price, quantity)
 * - onEdit: Function to call when edit button is clicked
 * - onDelete: Function to call when delete button is clicked
 */
function ProductCard({ product, onEdit, onDelete }) {
  // Inline styles for this component
  const styles = {
    card: {
      backgroundColor: "white",
      borderRadius: "12px",
      padding: "20px",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      transition: "transform 0.2s, box-shadow 0.2s",
      display: "flex",
      flexDirection: "column",
      gap: "10px",
    },
    header: {
      borderBottom: "2px solid #e2e8f0",
      paddingBottom: "10px",
      marginBottom: "10px",
    },
    title: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#2d3748",
      margin: 0,
    },
    category: {
      fontSize: "14px",
      color: "#718096",
      fontStyle: "italic",
      marginTop: "5px",
    },
    info: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 0",
    },
    label: {
      fontSize: "14px",
      color: "#4a5568",
      fontWeight: "600",
    },
    value: {
      fontSize: "16px",
      color: "#2d3748",
      fontWeight: "bold",
    },
    price: {
      fontSize: "24px",
      color: "#48bb78",
      fontWeight: "bold",
    },
    actions: {
      display: "flex",
      gap: "10px",
      marginTop: "10px",
      paddingTop: "10px",
      borderTop: "1px solid #e2e8f0",
    },
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h3 style={styles.title}>{product.name}</h3>
        <p style={styles.category}>Category: {product.category}</p>
      </div>

      <div style={styles.info}>
        <span style={styles.label}>Price:</span>
        <span style={styles.price}>${product.price}</span>
      </div>

      <div style={styles.info}>
        <span style={styles.label}>Quantity in Stock:</span>
        <span style={styles.value}>{product.quantity} units</span>
      </div>

      <div style={styles.actions}>
        <button className="secondary" onClick={() => onEdit(product)}>
          ✏️ Edit
        </button>
        <button className="danger" onClick={() => onDelete(product.id)}>
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
