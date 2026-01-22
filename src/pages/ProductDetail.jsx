import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

export default function ProductDetail({ product, onClose }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    alert('Added to cart!');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>

        <div className="product-detail-container">
          <div className="detail-image">
            <div className="image-display">{product.image}</div>
          </div>

          <div className="detail-info">
            <div className="detail-header">
              <h1>{product.name}</h1>
              <span className="detail-category">{product.category}</span>
            </div>

            <div className="detail-price">
              <span className="price">${product.price.toFixed(2)}</span>
            </div>

            <p className="detail-description">{product.description}</p>

            <div className="detail-features">
              <h3>Key Features</h3>
              <ul>
                {product.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>
            </div>

            <div className="detail-actions">
              <div className="quantity-selector">
                <label htmlFor="quantity">Quantity:</label>
                <input
                  id="quantity"
                  type="number"
                  min="1"
                  max="10"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                />
              </div>
              <button className="btn-add-to-cart" onClick={handleAddToCart}>
                Add to Cart - ${(product.price * quantity).toFixed(2)}
              </button>
            </div>

            <div className="detail-benefits">
              <div className="benefit">
                <span>🚚</span>
                <p><strong>Free Shipping</strong> on orders over $50</p>
              </div>
              <div className="benefit">
                <span>🔄</span>
                <p><strong>Easy Returns</strong> within 30 days</p>
              </div>
              <div className="benefit">
                <span>✓</span>
                <p><strong>Satisfaction Guaranteed</strong> or your money back</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
