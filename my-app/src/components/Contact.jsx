import React, { useState } from 'react';
import './Contact.css';

const offices = [
  { city: 'New Delhi', emoji: '🏛️', address: 'Connaught Place, New Delhi - 110001', phone: '+91 6398423766', hours: 'Mon–Sat: 9AM – 7PM' },
  { city: 'Mumbai', emoji: '🌊', address: 'Bandra West, Mumbai - 400050', phone: '+91 8700125587', hours: 'Mon–Sat: 9AM – 7PM' },
  { city: 'Bangalore', emoji: '🌿', address: 'Koramangala, Bangalore - 560034', phone: '+91 6398423766', hours: 'Mon–Sat: 9AM – 7PM' },
];

const faqs = [
  { q: 'How do I start the property buying process?', a: 'Simply contact our agents, share your requirements and budget, and we will show you curated options matching your needs. Our team handles all paperwork and legal verification.' },
  { q: 'Are all properties legally verified?', a: 'Yes! Every property listed on Dream House goes through a thorough legal verification process, including title check, encumbrance certificate, and approval verification.' },
  { q: 'Do you help with home loans?', a: 'Absolutely. We partner with leading banks and NBFCs to help you secure the best home loan rates. Our financial advisors offer free consultation.' },
  { q: 'What are your service charges?', a: 'Our brokerage is competitive and fully transparent — no hidden fees. We charge a standard brokerage of 1–2% only on successful transactions.' },
];

function Contact({ showToast }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: 'buy', message: '' });
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      showToast('Please fill all required fields!', 'error');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showToast('Message sent! Our agent will contact you within 24 hours. 🎉', 'success');
      setForm({ name: '', email: '', phone: '', interest: 'buy', message: '' });
    }, 1500);
  };

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Get in <span className="gold-text">Touch</span></h1>
          <p>Our expert agents are ready to help you find your dream home. Reach out today!</p>
        </div>
      </section>

      <div className="contact-container">
        {/* Main Grid */}
        <div className="contact-grid">
          {/* Form */}
          <div className="contact-form-card">
            <h2>Send Us a Message</h2>
            <p className="form-subtitle">Fill out the form and we'll get back to you within 24 hours.</p>

            <div className="form-group-row">
              <div className="form-group">
                <label>Your Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Rajeev"
                />
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="rajeevmathur6398gmail.com"
                />
              </div>
            </div>

            <div className="form-group-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 8700125587"
                />
              </div>
              <div className="form-group">
                <label>I'm Looking To</label>
                <select name="interest" value={form.interest} onChange={handleChange}>
                  <option value="buy">Buy a Property</option>
                  <option value="rent">Rent a Property</option>
                  <option value="sell">Sell My Property</option>
                  <option value="invest">Invest in Real Estate</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Your Message *</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="Tell us about your requirements, budget, preferred location..."
              />
            </div>

            <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
              {loading ? (
                <span className="loading-spinner">⏳ Sending...</span>
              ) : (
                '✉️ Send Message'
              )}
            </button>
          </div>

          {/* Info Panel */}
          <div className="contact-info-panel">
            <div className="info-card">
              <h3>Contact Information</h3>
              <div className="contact-details">
                <div className="contact-detail-item">
                  <span className="detail-icon">📞</span>
                  <div>
                    <div className="detail-label">Phone</div>
                    <div className="detail-value">+91 6398423766</div>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <span className="detail-icon">✉️</span>
                  <div>
                    <div className="detail-label">Email</div>
                    <div className="detail-value">rajeevmathur6398@gmail.com</div>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <span className="detail-icon">🕐</span>
                  <div>
                    <div className="detail-label">Working Hours</div>
                    <div className="detail-value">Mon–Sat: 9AM – 7PM</div>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <span className="detail-icon">💬</span>
                  <div>
                    <div className="detail-label">WhatsApp</div>
                    <div className="detail-value">+91 6398423766</div>
                  </div>
                </div>
              </div>

              <div className="response-badge">
                <span>⚡</span>
                <div>
                  <strong>Average Response Time</strong>
                  <p>Under 2 hours on working days</p>
                </div>
              </div>
            </div>

            <div className="social-card">
              <h3>Follow Us</h3>
              <p>Stay updated with new listings and real estate tips</p>
              <div className="social-links">
                {[
                  { icon: '📘', name: 'Facebook', handle: '@DreamHouseIndia' },
                  { icon: '📸', name: 'Instagram', handle: '@dreamhouse.in' },
                  { icon: '🐦', name: 'Twitter', handle: '@DreamHouseRE' },
                  { icon: '💼', name: 'LinkedIn', handle: 'Dream House RE' },
                ].map((s, i) => (
                  <div key={i} className="social-link">
                    <span className="s-icon">{s.icon}</span>
                    <div>
                      <div className="s-name">{s.name}</div>
                      <div className="s-handle">{s.handle}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Offices */}
        <div className="offices-section">
          <div className="section-header">
            <h2>Our Offices</h2>
            <div className="gold-line" />
          </div>
          <div className="offices-grid">
            {offices.map((office, i) => (
              <div key={i} className="office-card">
                <div className="office-emoji">{office.emoji}</div>
                <h3>{office.city}</h3>
                <p className="office-address">📍 {office.address}</p>
                <p className="office-phone">📞 {office.phone}</p>
                <p className="office-hours">🕐 {office.hours}</p>
                <button className="office-btn">Get Directions →</button>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="faq-section">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <div className="gold-line" />
          </div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? 'open' : ''}`}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{faq.q}</span>
                  <span className="faq-arrow">{openFaq === i ? '▲' : '▼'}</span>
                </button>
                {openFaq === i && (
                  <div className="faq-answer">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
