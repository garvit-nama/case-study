import { useCart } from '../context/CartContext';
import './ProductCard.css';

export default function ProductCard({ product, onDetailsClick }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <div className="product-image">{product.image}</div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-features">
          {product.features.slice(0, 2).map((feature, idx) => (
            <span key={idx} className="feature-tag">
              {feature}
            </span>
          ))}
        </div>
        <div className="product-footer">
          <span className="price">${product.price.toFixed(2)}</span>
          <div className="product-actions">
            <button
              className="btn-details"
              onClick={() => onDetailsClick(product)}
            >
              View
            </button>
            <button
              className="btn-add-cart"
              onClick={() => addToCart(product)}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
