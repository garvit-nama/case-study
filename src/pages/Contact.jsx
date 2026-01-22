import { useState } from 'react';
import founderImage from '../assets/jj.jpeg';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all required fields');
      return;
    }
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Reach out anytime!</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <div className="info-card">
            <span className="info-icon">📧</span>
            <h3>Email</h3>
            <p>garvti.nama18@gmail.com</p>
            <p className="response-time">Response within 24 hours</p>
          </div>

          <div className="info-card">
            <span className="info-icon">📞</span>
            <h3>Phone</h3>
            <p>9024478355</p>
            <p className="response-time">Mon-Fri 9am-5pm EST</p>
          </div>

          <div className="info-card">
            <span className="info-icon">📍</span>
            <h3>Address</h3>
            <p>1212, GBP Road</p>
            <p>Kharar, Punjab</p>
          </div>

          <div className="info-card">
            <span className="info-icon">⏱️</span>
            <h3>Business Hours</h3>
            <p>Monday - Friday: 9am - 5pm EST</p>
            <p>Saturday - Sunday: 10am - 3pm EST</p>
          </div>

          <div className="founder-card">
            <img src={founderImage} alt="Garvit Nama, Founder" className="founder-image" />
            <div className="founder-content">
              <h3>Meet Our Founder</h3>
              <p>
                At Earthly Liquids, our journey began with a simple yet powerful belief: everyday cleaning 
                should not come at the cost of our health or the planet. As a founder, I have always questioned 
                why products meant to create cleanliness often introduce harsh chemicals into our homes, hospitals, 
                and workplaces.
              </p>
              <p>
                Earthly Liquids was created to bridge this gap—by offering effective, natural-based cleaning 
                solutions that are safer, sustainable, and honest in their purpose. We are committed to conscious 
                innovation, transparent practices, and responsible sourcing, ensuring that every product we create 
                reflects care for people and the environment alike.
              </p>
              <p>
                This is more than a brand for us; it is a step towards cleaner spaces and a healthier future.
              </p>
              <p className="founder-signature">
                <strong>— Garvit Nama</strong><br />
                Founder, Earthly Liquids
              </p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send us a Message</h2>

          {submitted && (
            <div className="success-message">
              ✓ Thank you! Your message has been sent successfully. We'll get back to you soon!
            </div>
          )}

          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What is this about?"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us how we can help..."
              rows="6"
              required
            ></textarea>
          </div>

          <button type="submit" className="btn-submit">
            Send Message
          </button>
        </form>
      </div>

      <div className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h3>Are your products safe for children?</h3>
            <p>Yes! All our products are non-toxic and hypoallergenic, making them safe for families with children and pets.</p>
          </div>
          <div className="faq-item">
            <h3>What is your return policy?</h3>
            <p>We offer a 30-day money-back guarantee. If you're not satisfied, we'll refund your purchase, no questions asked.</p>
          </div>
          <div className="faq-item">
            <h3>Do you offer wholesale pricing?</h3>
            <p>Yes! We work with retailers and businesses. Contact us at wholesale@earthlyliquids.com for information.</p>
          </div>
          <div className="faq-item">
            <h3>How long does shipping take?</h3>
            <p>Standard shipping takes 5-7 business days. Express shipping options are available at checkout.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
