import React, { useState } from 'react';
import './Properties.css';

import house1 from '../images/House 1.jpg';
import house2 from '../images/House 2.jpeg';
import house3 from '../images/House 3.jpg';
import house4 from '../images/House 4.avif';
import house5 from '../images/House 5.png';
import house6 from '../images/House 6.jpg';
import house7 from '../images/House 7.png';
import house8 from '../images/House 8.jpg';

const allProperties = [
  { id: 1, type: 'apartment', title: 'Luxury Sky Apartment', location: 'Connaught Place, Delhi', price: '₹1.8 Cr', beds: 3, baths: 2, area: '1,450 sqft', image: house1, badge: 'Featured', tag: 'buy' },
  { id: 2, type: 'villa', title: 'Green Garden Villa', location: 'Banjara Hills, Hyderabad', price: '₹3.2 Cr', beds: 4, baths: 3, area: '2,800 sqft', image: house2, badge: 'New', tag: 'buy' },
  { id: 3, type: 'house', title: 'Heritage Bungalow', location: 'Jubilee Hills, Bangalore', price: '₹2.5 Cr', beds: 5, baths: 4, area: '3,500 sqft', image: house3, badge: 'Hot', tag: 'buy' },
  { id: 4, type: 'apartment', title: 'Sea-View Studio', location: 'Marine Drive, Mumbai', price: '₹85,000/mo', beds: 1, baths: 1, area: '650 sqft', image: house4, badge: 'Rent', tag: 'rent' },
  { id: 5, type: 'villa', title: 'Forest Edge Villa', location: 'Whitefield, Bangalore', price: '₹1.5 Cr', beds: 3, baths: 2, area: '2,100 sqft', image: house5, badge: 'Featured', tag: 'buy' },
  { id: 6, type: 'plot', title: 'Prime Commercial Plot', location: 'Sector 18, Noida', price: '₹95 L', beds: 0, baths: 0, area: '1,200 sqft', image: house6, badge: 'Investment', tag: 'buy' },
  { id: 7, type: 'apartment', title: 'Modern 2BHK Flat', location: 'Salt Lake, Kolkata', price: '₹45,000/mo', beds: 2, baths: 2, area: '980 sqft', image: house7, badge: 'Rent', tag: 'rent' },
  { id: 8, type: 'house', title: 'Independent Row House', location: 'Anna Nagar, Chennai', price: '₹1.1 Cr', beds: 4, baths: 3, area: '2,200 sqft', image: house8, badge: 'New', tag: 'buy' },
];

const filters = ['all', 'buy', 'rent', 'apartment', 'villa', 'house', 'plot'];

function Properties({ showToast }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [wishlist, setWishlist] = useState([]);
  const [viewMode, setViewMode] = useState('grid');

  const toggleWishlist = (id) => {
    setWishlist(prev => {
      if (prev.includes(id)) {
        showToast('Removed from wishlist', 'error');
        return prev.filter(w => w !== id);
      } else {
        showToast('Added to wishlist! ❤️', 'success');
        return [...prev, id];
      }
    });
  };

  const filtered = allProperties.filter(p => {
    const matchFilter = activeFilter === 'all' || p.type === activeFilter || p.tag === activeFilter;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
                        p.location.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div className="properties-page">
      <div className="properties-hero">
        <div className="prop-hero-content">
          <h1>Find Your Perfect <span className="gold-text">Property</span></h1>
          <p>Browse our curated collection of premium properties across India</p>
        </div>
      </div>

      <div className="properties-container">
        <div className="filters-bar">
          <div className="filter-tabs">
            {filters.map(f => (
              <button
                key={f}
                className={`filter-tab ${activeFilter === f ? 'active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <div className="filters-right">
            <div className="search-mini">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search properties..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="default">Sort By</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="area">Largest Area</option>
            </select>
            <div className="view-toggle">
              <button className={viewMode === 'grid' ? 'active' : ''} onClick={() => setViewMode('grid')}>⊞</button>
              <button className={viewMode === 'list' ? 'active' : ''} onClick={() => setViewMode('list')}>☰</button>
            </div>
          </div>
        </div>

        <div className="results-count">
          <span>{filtered.length} properties found</span>
          {search && (
            <span className="search-tag">
              for "{search}" <button onClick={() => setSearch('')}>✕</button>
            </span>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="no-results">
            <div style={{ fontSize: '4rem' }}>🔍</div>
            <h3>No Properties Found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className={`properties-grid ${viewMode}`}>
            {filtered.map((prop, i) => (
              <PropertyCard
                key={prop.id}
                prop={prop}
                index={i}
                isWishlisted={wishlist.includes(prop.id)}
                onWishlist={() => toggleWishlist(prop.id)}
                onContact={() => showToast(`Contacting agent for ${prop.title}...`, 'success')}
                listMode={viewMode === 'list'}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function PropertyCard({ prop, index, isWishlisted, onWishlist, onContact, listMode }) {
  return (
    <div className={`property-card ${listMode ? 'list-mode' : ''}`} style={{ animationDelay: `${index * 0.08}s` }}>
      <div className="prop-image">
        <img src={prop.image} alt={prop.title} className="prop-img" />
        <div className="prop-badge">{prop.badge}</div>
        <button className={`wishlist-btn ${isWishlisted ? 'active' : ''}`} onClick={onWishlist}>
          {isWishlisted ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="prop-info">
        <div className="prop-price">{prop.price}</div>
        <h3 className="prop-title">{prop.title}</h3>
        <p className="prop-location">📍 {prop.location}</p>

        <div className="prop-specs">
          {prop.beds > 0 && <span>🛏 {prop.beds} Beds</span>}
          {prop.baths > 0 && <span>🚿 {prop.baths} Baths</span>}
          <span>📐 {prop.area}</span>
        </div>

        <div className="prop-actions">
          <button className="btn-contact" onClick={onContact}>Contact Agent</button>
          <button className="btn-details">View Details →</button>
        </div>
      </div>
    </div>
  );
}

export default Properties;
