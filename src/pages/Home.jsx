import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import './Home.css';

const FadeInSection = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

export default function Home({ onNavigate, onProductDetails }) {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  const handleShopClick = () => {
    onNavigate('products');
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="home">
      {/* Hero Section with Parallax */}
      <div className="hero-container">
        <motion.div style={{ y: y1 }} className="hero-bg" />
        <motion.div style={{ y: y2 }} className="hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Pure Nature,<br />Perfect Clean
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Discover the power of natural cleaning solutions that are safe for your family and the planet
          </motion.p>
          <motion.button
            className="btn-primary"
            onClick={handleShopClick}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            Shop Now
          </motion.button>
        </motion.div>
      </div>

      {/* Benefits Section */}
      <section className="section-padding benefits">
        <FadeInSection>
          <div className="section-header">
            <h2>Why Choose Earthly Liquids?</h2>
            <p className="section-subtitle">Committed to sustainability without compromising on quality.</p>
          </div>
        </FadeInSection>

        <motion.div
          className="benefits-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {[
            { icon: "🌿", title: "100% Natural", desc: "Made with natural ingredients, no harmful chemicals." },
            { icon: "♻️", title: "Eco-Friendly", desc: "Biodegradable formulas safe for the environment." },
            { icon: "👨‍👩‍👧‍👦", title: "Family Safe", desc: "Non-toxic and hypoallergenic, safe around kids & pets." },
            { icon: "💪", title: "Powerful Results", desc: "Highly effective cleaning power without residue." }
          ].map((benefit, index) => (
            <motion.div key={index} className="benefit-card glass-panel" variants={item}>
              <span className="benefit-icon">{benefit.icon}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Featured Products */}
      <section className="section-padding featured-products">
        <FadeInSection>
          <div className="section-header">
            <h2>Featured Products</h2>
            <p className="section-subtitle">Bestsellers loved by thousands of families</p>
          </div>
        </FadeInSection>

        <motion.div
          className="products-showcase"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {[
            {
              id: 1,
              name: 'All-Purpose Cleaner',
              category: 'cleaners',
              price: 12.99,
              image: '🧹',
              description: 'Eco-friendly all-purpose cleaner made from natural ingredients.',
              features: ['100% Natural', 'Non-toxic', 'Biodegradable', 'Fresh scent'],
            },
            {
              id: 6,
              name: 'Laundry Detergent',
              category: 'laundry',
              price: 11.99,
              image: '👕',
              description: 'Plant-based laundry detergent safe for all fabrics.',
              features: ['Plant-based', 'Hypoallergenic', 'Color safe', 'Fresh scent'],
            },
            {
              id: 3,
              name: 'Bathroom Scrub',
              category: 'specialty',
              price: 14.99,
              image: '🛁',
              description: 'Powerful natural bathroom cleaner for tiles and grout.',
              features: ['Powerful formula', 'Grout cleaner', 'Plant-based', 'Fresh scent'],
            }
          ].map((product) => (
            <motion.div
              key={product.id}
              className="product-item glass-panel"
              variants={item}
              whileHover={{ y: -10 }}
              onClick={() => onProductDetails(product)}
            >
              <div className="showcase-image">{product.image}</div>
              <h3>{product.name}</h3>
              <p>${product.price}</p>
            </motion.div>
          ))}
        </motion.div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <motion.button
            className="btn-primary"
            onClick={handleShopClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Products
          </motion.button>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <motion.div
          className="newsletter-content"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Join Our Community</h2>
          <p>Get 10% off your first order and exclusive tips for natural living</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button className="btn-primary">Subscribe</button>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="section-padding cta">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Ready for a Cleaner Tomorrow?</h2>
          <p>Join thousands of families making the switch to natural cleaning</p>
          <motion.button
            className="btn-primary"
            onClick={handleShopClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}
