import { useCart } from '../context/CartContext';
import './Cart.css';

export default function Cart({ onCheckout }) {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <h1>Shopping Cart</h1>
        <div className="empty-cart">
          <span className="empty-icon">🛒</span>
          <h2>Your cart is empty</h2>
          <p>Add some natural cleaning products to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      <div className="cart-container">
        {/* Cart Items */}
        <div className="cart-items">
          <div className="cart-header">
            <div>Product</div>
            <div>Price</div>
            <div>Quantity</div>
            <div>Total</div>
            <div></div>
          </div>

          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="item-product">
                <span className="item-image">{item.image}</span>
                <div>
                  <p className="item-name">{item.name}</p>
                  <p className="item-category">{item.category}</p>
                </div>
              </div>
              <div className="item-price">${item.price.toFixed(2)}</div>
              <div className="item-quantity">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  −
                </button>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(item.id, parseInt(e.target.value) || 1)
                  }
                />
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              <div className="item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              <button
                className="item-remove"
                onClick={() => removeFromCart(item.id)}
                title="Remove item"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="cart-summary">
          <div className="summary-box">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span className="shipping-cost">FREE</span>
            </div>

            <div className="summary-row">
              <span>Tax</span>
              <span>${(getTotalPrice() * 0.08).toFixed(2)}</span>
            </div>

            <div className="summary-row total">
              <span>Total</span>
              <span>${(getTotalPrice() * 1.08).toFixed(2)}</span>
            </div>

            <button className="btn-checkout" onClick={onCheckout}>
              Proceed to Checkout
            </button>

            <div className="summary-benefits">
              <p>✓ 100% Natural Products</p>
              <p>✓ Secure Payment</p>
              <p>✓ Free Returns</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
