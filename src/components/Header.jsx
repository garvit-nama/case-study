import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import logoSvg from '../assets/earthly-logo.svg';
import './Header.css';

export default function Header({ onNavigate, currentPage }) {
  const { getTotalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo" onClick={() => handleNavClick('home')}>
          <img src={logoSvg} alt="Earthly Liquids" className="logo-image" />
          <div className="logo-text">
            <h1>Earthly Liquids</h1>
          </div>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <nav className={`nav ${menuOpen ? 'active' : ''}`}>
          {['home', 'products', 'about', 'contact'].map((page) => (
            <button
              key={page}
              className={`nav-link ${currentPage === page ? 'active' : ''}`}
              onClick={() => handleNavClick(page)}
            >
              {page.charAt(0).toUpperCase() + page.slice(1)}
            </button>
          ))}
        </nav>

        <button
          className={`cart-button ${currentPage === 'cart' ? 'active' : ''}`}
          onClick={() => handleNavClick('cart')}
          aria-label="Cart"
        >
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{getTotalItems()}</span>
        </button>
      </div>
    </header>
  );
}
