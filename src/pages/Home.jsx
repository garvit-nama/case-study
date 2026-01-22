import ProductCard from '../components/ProductCard';
import './Home.css';

export default function Home({ onNavigate, onProductDetails }) {
  const handleShopClick = () => {
    onNavigate('products');
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Pure Nature, Perfect Clean</h1>
          <p>Discover the power of natural cleaning solutions that are safe for your family and the planet</p>
          <button className="btn-primary" onClick={handleShopClick}>
            Shop Now
          </button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <h2>Why Choose Earthly Liquids?</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <span className="benefit-icon">🌿</span>
            <h3>100% Natural</h3>
            <p>Made with natural ingredients, no harmful chemicals or synthetic additives.</p>
          </div>
          <div className="benefit-card">
            <span className="benefit-icon">♻️</span>
            <h3>Eco-Friendly</h3>
            <p>Biodegradable formulas that are safe for the environment and waterways.</p>
          </div>
          <div className="benefit-card">
            <span className="benefit-icon">👨‍👩‍👧‍👦</span>
            <h3>Family Safe</h3>
            <p>Non-toxic and hypoallergenic, safe around children and pets.</p>
          </div>
          <div className="benefit-card">
            <span className="benefit-icon">💪</span>
            <h3>Powerful Results</h3>
            <p>Highly effective cleaning power without the chemical smell or residue.</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <h2>Featured Products</h2>
        <p className="section-subtitle">Bestsellers loved by thousands of families</p>
        <div className="products-showcase">
          <div className="product-item" onClick={() => onProductDetails({
            id: 1,
            name: 'All-Purpose Cleaner',
            category: 'cleaners',
            price: 12.99,
            image: '🧹',
            description: 'Eco-friendly all-purpose cleaner made from natural ingredients. Perfect for kitchen, bathroom, and general surfaces.',
            features: ['100% Natural', 'Non-toxic', 'Biodegradable', 'Fresh scent'],
          })}>
            <div className="showcase-image">🧹</div>
            <h3>All-Purpose Cleaner</h3>
            <p>$12.99</p>
          </div>
          <div className="product-item" onClick={() => onProductDetails({
            id: 6,
            name: 'Laundry Detergent',
            category: 'laundry',
            price: 11.99,
            image: '👕',
            description: 'Plant-based laundry detergent safe for all fabrics. Powerful cleaning with zero synthetic chemicals.',
            features: ['Plant-based', 'Hypoallergenic', 'Color safe', 'Fresh scent'],
          })}>
            <div className="showcase-image">👕</div>
            <h3>Laundry Detergent</h3>
            <p>$11.99</p>
          </div>
          <div className="product-item" onClick={() => onProductDetails({
            id: 3,
            name: 'Bathroom Scrub',
            category: 'specialty',
            price: 14.99,
            image: '🛁',
            description: 'Powerful natural bathroom cleaner for tiles, grout, and fixtures. Removes tough stains gently.',
            features: ['Powerful formula', 'Grout cleaner', 'Plant-based', 'Fresh scent'],
          })}>
            <div className="showcase-image">🛁</div>
            <h3>Bathroom Scrub</h3>
            <p>$14.99</p>
          </div>
        </div>
        <button className="btn-primary" onClick={handleShopClick}>
          View All Products
        </button>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <div className="newsletter-content">
          <h2>Join Our Community</h2>
          <p>Get 10% off your first order and exclusive tips for natural living</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button className="btn-primary">Subscribe</button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready for a Cleaner Tomorrow?</h2>
        <p>Join thousands of families making the switch to natural cleaning</p>
        <button className="btn-primary" onClick={handleShopClick}>
          Get Started
        </button>
      </section>
    </div>
  );
}
