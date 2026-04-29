import React from 'react';
import './About.css';

const team = [
  { name: 'Vikram Malhotra', role: 'Founder & CEO', avatar: '👨‍💼', exp: '20 yrs exp', specialty: 'Luxury Properties' },
  { name: 'Priya Kapoor', role: 'Head of Sales', avatar: '👩‍💼', exp: '14 yrs exp', specialty: 'Residential Homes' },
  { name: 'Arjun Reddy', role: 'Legal Advisor', avatar: '👨‍⚖️', exp: '18 yrs exp', specialty: 'Property Law' },
  { name: 'Sneha Patel', role: 'Interior Design', avatar: '👩‍🎨', exp: '10 yrs exp', specialty: 'Home Staging' },
];

const milestones = [
  { year: '2008', event: 'Dream House founded in New Delhi' },
  { year: '2011', event: 'Expanded to Mumbai and Bangalore' },
  { year: '2015', event: 'Crossed 500 successful transactions' },
  { year: '2018', event: 'Launched digital property platform' },
  { year: '2021', event: 'Expanded to 10 major cities across India' },
  { year: '2024', event: '1,800+ happy families and counting' },
];

const values = [
  { icon: '🎯', title: 'Integrity', desc: 'We operate with complete transparency and honesty in every transaction.' },
  { icon: '🤝', title: 'Trust', desc: 'Building lasting relationships with clients through consistent excellence.' },
  { icon: '💡', title: 'Innovation', desc: 'Using the latest technology to simplify your property journey.' },
  { icon: '🌟', title: 'Excellence', desc: 'We set the highest standards in real estate service delivery.' },
];

function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-content">
          <div className="about-badge">Our Story</div>
          <h1>Turning <span className="gold-text">Dreams</span> Into<br />Real Addresses</h1>
          <p>For over 15 years, Dream House has been India's most trusted partner in finding the perfect home. We don't just sell properties — we help people build their futures.</p>
        </div>
        <div className="about-hero-stats">
          {[
            { n: '15+', l: 'Years of Excellence' },
            { n: '10', l: 'Cities Covered' },
            { n: '1,800+', l: 'Families Served' },
            { n: '50+', l: 'Expert Agents' },
          ].map((s, i) => (
            <div key={i} className="hero-stat">
              <span className="hero-stat-n">{s.n}</span>
              <span className="hero-stat-l">{s.l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="mission-section">
        <div className="about-container">
          <div className="mission-grid">
            <div className="mission-visual">
              <div className="mission-card-main">
                <span style={{ fontSize: '5rem' }}>🏛️</span>
                <h3>Our Mission</h3>
                <p>To make the dream of owning a perfect home a reality for every Indian family — with integrity, expertise, and care.</p>
              </div>
              <div className="mission-card-accent">
                <span style={{ fontSize: '2rem' }}>🌟</span>
                <p>Trusted by 1,800+ families across India</p>
              </div>
            </div>
            <div className="mission-content">
              <h2>We're More Than Just a <span className="gold-text">Real Estate Agency</span></h2>
              <div className="gold-line" style={{ margin: '16px 0' }} />
              <p>Dream House was founded with a simple belief: everyone deserves a beautiful home. Since 2008, we have been helping individuals and families navigate the complex world of real estate with confidence and ease.</p>
              <p>Our team of 50+ certified real estate experts brings deep local knowledge, legal expertise, and genuine care to every client interaction. We don't close deals — we open doors.</p>
              <div className="mission-highlights">
                {['Zero hidden charges', 'Legal verification on every property', 'Post-sale support included', 'EMI & loan assistance available'].map((h, i) => (
                  <div key={i} className="highlight-item">
                    <span className="check">✓</span> {h}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section">
        <div className="about-container">
          <div className="section-header">
            <h2>Our Core Values</h2>
            <div className="gold-line" />
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="about-container">
          <div className="section-header">
            <h2>Meet Our Expert Team</h2>
            <div className="gold-line" />
            <p>Our experienced professionals are dedicated to making your real estate journey seamless.</p>
          </div>
          <div className="team-grid">
            {team.map((member, i) => (
              <div key={i} className="team-card">
                <div className="team-avatar">{member.avatar}</div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <div className="team-tags">
                    <span>{member.exp}</span>
                    <span>{member.specialty}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section">
        <div className="about-container">
          <div className="section-header">
            <h2>Our Journey</h2>
            <div className="gold-line" />
          </div>
          <div className="timeline">
            {milestones.map((m, i) => (
              <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-year">{m.year}</div>
                  <p>{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
