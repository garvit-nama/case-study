import { useState } from 'react';
import { useCart } from '../context/CartContext';
import logoSvg from '../assets/earthly-logo.svg';
import './Header.css';

export default function Header({ onNavigate, currentPage }) {
  const { getTotalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (page) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={() => handleNavClick('home')}>
          <img src={logoSvg} alt="Earthly Liquids" className="logo-image" />
          <div className="logo-text">
            <h1>Earthly Liquids</h1>
            <p className="tagline">Natural Cleaning Solutions</p>
          </div>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={`nav ${menuOpen ? 'active' : ''}`}>
          <button
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            Home
          </button>
          <button
            className={`nav-link ${currentPage === 'products' ? 'active' : ''}`}
            onClick={() => handleNavClick('products')}
          >
            Products
          </button>
          <button
            className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
            onClick={() => handleNavClick('about')}
          >
            About
          </button>
          <button
            className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`}
            onClick={() => handleNavClick('contact')}
          >
            Contact
          </button>
        </nav>

        <button
          className={`cart-button ${currentPage === 'cart' ? 'active' : ''}`}
          onClick={() => handleNavClick('cart')}
        >
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{getTotalItems()}</span>
        </button>
      </div>
    </header>
  );
}
