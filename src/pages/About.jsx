import './About.css';

export default function About({ onNavigate }) {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About Earthly Liquids</h1>
        <p>Our Mission: Pure Nature, Powerful Clean</p>
      </div>

      <div className="about-container">
        <section className="about-section">
          <div className="section-content">
            <h2>Our Story</h2>
            <p>
              Earthly Liquids was founded in 2020 by a team of environmental scientists and parents who were frustrated with the harsh chemicals in traditional cleaning products. We wanted to create a line of effective, natural cleaning solutions that protect both our families and the planet.
            </p>
            <p>
              Today, we're proud to serve thousands of households across the country, helping families make the switch to clean that's truly clean—for everyone.
            </p>
          </div>
          <div className="section-image">🌱</div>
        </section>

        <section className="about-section reverse">
          <div className="section-content">
            <h2>Our Commitment</h2>
            <ul className="commitment-list">
              <li>✓ 100% natural ingredients sourced sustainably</li>
              <li>✓ Zero synthetic chemicals or artificial additives</li>
              <li>✓ Fully biodegradable formulas</li>
              <li>✓ Cruelty-free and never tested on animals</li>
              <li>✓ Recyclable and eco-friendly packaging</li>
              <li>✓ Carbon-neutral shipping</li>
            </ul>
          </div>
          <div className="section-image">♻️</div>
        </section>

        <section className="about-section">
          <div className="section-content">
            <h2>Why Natural Matters</h2>
            <p>
              Traditional cleaning products contain harsh chemicals that can harm your family's health and our environment. Studies show that indoor air pollution from cleaning products is a growing concern, especially in homes with children.
            </p>
            <p>
              Our natural formulas are just as effective at cleaning while being safe for your family, your pets, and the planet. We use essential oils, plant-based surfactants, and other natural compounds that have been trusted for generations.
            </p>
          </div>
          <div className="section-image">👨‍👩‍👧‍👦</div>
        </section>

        <section className="stats">
          <h2>By The Numbers</h2>
          <div className="stats-grid">
            <div className="stat">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat">
              <div className="stat-number">12M</div>
              <div className="stat-label">Bottles Sold</div>
            </div>
            <div className="stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Natural Ingredients</div>
            </div>
            <div className="stat">
              <div className="stat-number">98%</div>
              <div className="stat-label">Customer Satisfaction</div>
            </div>
          </div>
        </section>

        <section className="team-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value">
              <span className="value-icon">🌍</span>
              <h3>Sustainability</h3>
              <p>We're committed to minimizing our environmental impact in every aspect of our business.</p>
            </div>
            <div className="value">
              <span className="value-icon">🤝</span>
              <h3>Integrity</h3>
              <p>Transparent ingredients, honest labeling, and genuine care for our customers.</p>
            </div>
            <div className="value">
              <span className="value-icon">🔬</span>
              <h3>Innovation</h3>
              <p>Continuously improving our formulas through research and customer feedback.</p>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <h2>Join the Natural Cleaning Revolution</h2>
          <p>Be part of a growing community making healthier choices for their homes</p>
          <button className="btn-primary" onClick={() => onNavigate('products')}>
            Shop Our Products
          </button>
        </section>
      </div>
    </div>
  );
}
