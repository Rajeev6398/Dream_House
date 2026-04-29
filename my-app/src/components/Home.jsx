import React, { useState, useEffect } from 'react';
import './Home.css';

const stats = [
  { number: '2,500+', label: 'Properties Listed' },
  { number: '1,800+', label: 'Happy Clients' },
  { number: '15+', label: 'Years Experience' },
  { number: '98%', label: 'Success Rate' },
];

const features = [
  {
    icon: '🏆',
    title: 'Best Properties',
    desc: 'Curated selection of premium homes across all budgets and locations.',
  },
  {
    icon: '🤝',
    title: 'Trusted Agents',
    desc: 'Experienced professionals who guide you every step of the way.',
  },
  {
    icon: '💰',
    title: 'Best Prices',
    desc: 'Competitive rates and transparent pricing with no hidden fees.',
  },
  {
    icon: '🔐',
    title: 'Secure Deals',
    desc: 'All transactions are legally verified and fully secure.',
  },
];

const testimonials = [
  {
    name: 'Rajeev Mathur',
    role: 'Homeowner, Delhi',
    avatar: '👩',
    text: 'Dream House made buying my first home an absolute dream! The agents were so helpful and transparent throughout the process.',
    rating: 5,
  },
  {
    name: 'Vikas',
    role: 'Investor, Mumbai',
    avatar: '👨',
    text: 'I have purchased 3 properties through Dream House. Best real estate agency in the country — professional, fast, and honest.',
    rating: 5,
  },
  {
    name: 'Anjali Singh',
    role: 'First-time Buyer, Bangalore',
    avatar: '👩‍💼',
    text: 'The team understood exactly what I needed and found my perfect home within 2 weeks. Highly recommended!',
    rating: 5,
  },
];

const heroImages = [
  { gradient: 'linear-gradient(135deg, #0F1B2D 0%, #1A3A5C 100%)', emoji: '🏙️', city: 'Luxury City Homes' },
  { gradient: 'linear-gradient(135deg, #1A2E45 0%, #0F3D2E 100%)', emoji: '🌿', city: 'Green Villa Retreats' },
  { gradient: 'linear-gradient(135deg, #2D1A0F 0%, #4A2C1A 100%)', emoji: '🏰', city: 'Heritage Estates' },
];

function Home({ showPage, showToast }) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [searchType, setSearchType] = useState('buy');
  const [location, setLocation] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex(prev => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!location.trim()) {
      showToast('Please enter a location to search!', 'error');
      return;
    }
    showToast(`Searching ${searchType === 'buy' ? 'properties' : 'rentals'} in ${location}...`, 'success');
    setTimeout(() => showPage('properties'), 800);
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" style={{ background: heroImages[heroIndex].gradient }}>
        <div className="hero-overlay" />
        <div className="hero-particles">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="particle" style={{ '--i': i }} />
          ))}
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <span>✨</span> India's #1 Real Estate Platform
          </div>
          <h1 className="hero-title">
            Find Your <span className="gold-text">Dream</span><br />
            Home Today
          </h1>
          <p className="hero-subtitle">
            Discover thousands of premium properties across India. 
            Your perfect home is just one search away.
          </p>

          {/* Search Bar */}
          <div className="search-card">
            <div className="search-tabs">
              {['buy', 'rent', 'sell'].map(tab => (
                <button
                  key={tab}
                  className={`search-tab ${searchType === tab ? 'active' : ''}`}
                  onClick={() => setSearchType(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
            <form className="search-form" onSubmit={handleSearch}>
              <div className="search-field">
                <span className="search-icon">📍</span>
                <input
                  type="text"
                  placeholder="Enter city, area or locality..."
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                />
              </div>
              <select className="search-select">
                <option>Any Type</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>House</option>
                <option>Plot</option>
                <option>Commercial</option>
              </select>
              <select className="search-select">
                <option>Any Budget</option>
                <option>Under ₹50L</option>
                <option>₹50L – ₹1Cr</option>
                <option>₹1Cr – ₹3Cr</option>
                <option>Above ₹3Cr</option>
              </select>
              <button type="submit" className="search-btn">
                🔍 Search
              </button>
            </form>
          </div>
        </div>

        {/* Hero Floating Card */}
        <div className="hero-float-card">
          <div className="float-emoji">{heroImages[heroIndex].emoji}</div>
          <div>
            <div className="float-label">Featured</div>
            <div className="float-city">{heroImages[heroIndex].city}</div>
          </div>
        </div>

        {/* Hero Dots */}
        <div className="hero-dots">
          {heroImages.map((_, i) => (
            <button
              key={i}
              className={`dot ${heroIndex === i ? 'active' : ''}`}
              onClick={() => setHeroIndex(i)}
            />
          ))}
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        {stats.map((stat, i) => (
          <div key={i} className="stat-item">
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Dream House?</h2>
            <div className="gold-line" />
            <p>We provide the best real estate experience with unmatched service and expertise.</p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="cta-content">
          <h2>Ready to Find Your Dream Home?</h2>
          <p>Browse thousands of verified listings with our expert agents by your side.</p>
          <div className="cta-buttons">
            <button className="btn-primary" onClick={() => showPage('properties')}>
              Browse Properties
            </button>
            <button className="btn-outline" onClick={() => showPage('contact')}>
              Talk to an Agent
            </button>
          </div>
        </div>
        <div className="cta-decoration">🏡</div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What Our Clients Say</h2>
            <div className="gold-line" />
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-stars">
                  {'⭐'.repeat(t.rating)}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <span className="author-avatar">{t.avatar}</span>
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-logo">🏛️ Dream House</span>
            <p>India's most trusted real estate platform. Find your perfect home today.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              {['Home', 'Properties', 'About Us', 'Contact'].map(link => (
                <li key={link}><span>{link}</span></li>
              ))}
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contact</h4>
            <p>📍 Connaught Place, New Delhi</p>
            <p>📞 +91 6398423766</p>
            <p>✉️ rajeevkumar22387@gmail.com</p>
          </div>
          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              {['📘', '📸', '🐦', '💼'].map((icon, i) => (
                <button key={i} className="social-btn">{icon}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 Dream House Real Estate. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
