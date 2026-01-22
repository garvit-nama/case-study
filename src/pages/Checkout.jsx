import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Checkout.css';

export default function Checkout({ onOrderComplete }) {
  const { getTotalPrice, getTotalItems, clearCart } = useCart();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.address) {
      alert('Please fill in all required fields');
      return;
    }
    
    setOrderPlaced(true);
    clearCart();
    
    setTimeout(() => {
      onOrderComplete();
    }, 3000);
  };

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="order-success">
          <div className="success-icon">✓</div>
          <h1>Order Placed Successfully!</h1>
          <p>Thank you for your purchase, {formData.firstName}!</p>
          <p>Confirmation email sent to {formData.email}</p>
          <div className="order-details">
            <p><strong>Order Total:</strong> ${(getTotalPrice() * 1.08).toFixed(2)}</p>
            <p><strong>Items:</strong> {getTotalItems()}</p>
          </div>
          <p className="redirect-message">Redirecting to home...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <h2>Shipping Information</h2>
            <div className="form-row">
              <input
                type="text"
                name="firstName"
                placeholder="First Name *"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
              />
            </div>
            <input
              type="email"
              name="email"
              placeholder="Email *"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
            />
            <input
              type="text"
              name="address"
              placeholder="Street Address *"
              value={formData.address}
              onChange={handleChange}
              required
            />
            <div className="form-row">
              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
              />
              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
              />
              <input
                type="text"
                name="zip"
                placeholder="ZIP Code"
                value={formData.zip}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Payment Information</h2>
            <input
              type="text"
              name="cardNumber"
              placeholder="Card Number"
              value={formData.cardNumber}
              onChange={handleChange}
              maxLength="16"
            />
            <div className="form-row">
              <input
                type="text"
                name="expiry"
                placeholder="MM/YY"
                value={formData.expiry}
                onChange={handleChange}
                maxLength="5"
              />
              <input
                type="text"
                name="cvv"
                placeholder="CVV"
                value={formData.cvv}
                onChange={handleChange}
                maxLength="3"
              />
            </div>
          </div>

          <button type="submit" className="btn-place-order">
            Place Order - ${(getTotalPrice() * 1.08).toFixed(2)}
          </button>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>
          <div className="summary-items">
            <p>Items: {getTotalItems()}</p>
            <p>Subtotal: ${getTotalPrice().toFixed(2)}</p>
            <p>Tax (8%): ${(getTotalPrice() * 0.08).toFixed(2)}</p>
            <p className="total">Total: ${(getTotalPrice() * 1.08).toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
