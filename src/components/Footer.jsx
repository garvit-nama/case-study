import './Footer.css';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Earthly Liquids</h3>
          <p>Premium natural cleaning solutions for conscious families.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="Twitter">𝕏</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><button onClick={() => onNavigate('home')}>Home</button></li>
            <li><button onClick={() => onNavigate('products')}>Products</button></li>
            <li><button onClick={() => onNavigate('about')}>About Us</button></li>
            <li><button onClick={() => onNavigate('contact')}>Contact</button></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Customer Service</h4>
          <ul>
            <li><a href="#shipping">Shipping Info</a></li>
            <li><a href="#returns">Returns & Refunds</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: garvti.nama18@gmail.com</p>
          <p>Phone: 9024478355</p>
          <p>Hours: Mon-Fri 9am-5pm EST</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Earthly Liquids. All rights reserved.</p>
      </div>
    </footer>
  );
}
