import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import './Header.css';
import logo from '../assets/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [hoveredItem, setHoveredItem] = useState(null);

  // Static content suggestions (can be replaced with an API)
  const contentSuggestions = [
    'Nova7',
    'MozGIS',
    'DRC',
    'GeoTrace',
    'Mission',
    'Launches',
    'Careers',
    'Updates',
    'Shop',
    'World Disaster Center',
    'Geospatial Intelligence',
    'Satellite Imagery',
    'Mineral Exploration',
    'Space Energy',
  ];

  // Preview content for each menu item using actual project assets
  const menuPreviews = {
    Mission: {
      image: '/mission-image.jpg',
      text: 'Advancing humanity’s future through sustainable space exploration and resource mining.',
      quote: '“The Earth is the cradle of humanity, but mankind cannot stay in the cradle forever.” – Konstantin Tsiolkovsky',
    },
    Launches: {
      video: '/video1.mp4',
      text: 'Pioneering launches to extract infinite resources from space for Earth’s future.',
      quote: '“We choose to go to the moon in this decade and do the other things, not because they are easy, but because they are hard.” – John F. Kennedy',
    },
    Careers: {
      image: '/careers-image.jpg',
      text: 'Join Xeltis to shape the future of space exploration and resource mining.',
      quote: '“The important thing is not to stop questioning. Curiosity has its own reason for existing.” – Albert Einstein',
    },
    Updates: {
      image: '/updates-image.jpg',
      text: 'Latest advancements in space mining and exploration technology.',
      quote: '“The universe is a pretty big place. If it’s just us, seems like an awful waste of space.” – Carl Sagan',
    },
    Shop: {
      image: '/shop-image.jpg',
      text: 'Access tools and data for space resource exploration in our shop.',
      quote: '“Space is for everybody. It’s not just for a few people in science or math, or for a select group of astronauts.” – Christa McAuliffe',
    },
  };

  useEffect(() => {
    // Simplified GSAP animations with fallback
    gsap.fromTo('.nav-logo', { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 1, delay: 0.5 });
    gsap.fromTo('.project-link', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, delay: 1 });
    gsap.fromTo('.right-section > *', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, delay: 1.5 });
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsSearchOpen(false);
    setHoveredItem(null);
    if (!isMenuOpen) {
      gsap.fromTo('.burger-menu-content', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
      gsap.fromTo('.burger-menu-content a', { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 });
    } else {
      gsap.to('.burger-menu-content', { opacity: 0, y: -20, duration: 0.5, ease: 'power2.in' });
    }
  };

  const openSearch = () => {
    setIsSearchOpen(true);
    setIsMenuOpen(false);
    gsap.fromTo('.search-content', { width: 0, opacity: 0 }, { width: '220px', opacity: 1, duration: 0.5, ease: 'power2.out' });
  };

  const closeSearch = () => {
    if (!searchQuery) {
      setIsSearchOpen(false);
      setSuggestions([]);
      gsap.to('.search-content', { width: 0, opacity: 0, duration: 0.5, ease: 'power2.in' });
    }
  };

  const handleSearchInput = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length > 0) {
      const filteredSuggestions = contentSuggestions.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery) {
      alert(`Searching for: ${searchQuery}`);
      setSearchQuery('');
      setSuggestions([]);
      setIsSearchOpen(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    setSuggestions([]);
    alert(`Navigating to: ${suggestion}`);
    setIsSearchOpen(false);
  };

  const handleBlur = () => {
    setTimeout(() => {
      if (!searchQuery) {
        setIsSearchOpen(false);
        setSuggestions([]);
        gsap.to('.search-content', { width: 0, opacity: 0, duration: 0.5, ease: 'power2.in' });
      }
    }, 200);
  };

  const handleMenuItemHover = (item) => {
    setHoveredItem(item);
    gsap.fromTo('.preview-container', { opacity: 0, x: 20, scale: 0.95 }, { opacity: 1, x: 0, scale: 1, duration: 0.3, ease: 'power2.out' });
  };

  const handleMenuItemLeave = () => {
    setHoveredItem(null);
    gsap.to('.preview-container', { opacity: 0, x: 20, scale: 0.95, duration: 0.3, ease: 'power2.in' });
  };

  return (
    <nav className={`sticky-nav ${isMenuOpen ? 'menu-open' : ''}`}>
      <Link to="/">
        <img src={logo} alt="Xeltis Logo" className="nav-logo" />
      </Link>
      <ul className="project-links">
        <li><Link to="/nova7" className="project-link">Nova7</Link></li>
        <li><Link to="/projects#mozgis" className="project-link">MozGIS</Link></li>
        <li><Link to="/projects#drc" className="project-link">DRC</Link></li>
        <li><Link to="/projects#geotrace" className="project-link">GeoTrace</Link></li>
      </ul>
      <div className="right-section">
        <div className="search-container" onMouseEnter={openSearch} onMouseLeave={closeSearch}>
          <div className="search-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          {isSearchOpen && (
            <div className="search-content">
              <form onSubmit={handleSearchSubmit}>
                <div className="search-input-wrapper">
                  <input
                    type="text"
                    placeholder="Explore..."
                    value={searchQuery}
                    onChange={handleSearchInput}
                    onBlur={handleBlur}
                    autoFocus
                  />
                </div>
              </form>
              {suggestions.length > 0 && (
                <ul className="search-suggestions">
                  {suggestions.map((suggestion, index) => (
                    <li key={index} onClick={() => handleSuggestionClick(suggestion)}>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
        <Link to="/shop" className="shop-link">Shop</Link>
        <div className="burger-menu" onClick={toggleMenu}>
          <div className={`burger-icon ${isMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        {isMenuOpen && (
          <div className="burger-menu-content">
            <div
              onMouseEnter={() => handleMenuItemHover('Mission')}
              onMouseLeave={handleMenuItemLeave}
            >
              <Link to="/mission" onClick={toggleMenu}>Mission</Link>
              {hoveredItem === 'Mission' && (
                <div className="preview-container">
                  <img src={menuPreviews.Mission.image} alt="Mission Preview" />
                  <p>{menuPreviews.Mission.text}</p>
                  <blockquote>{menuPreviews.Mission.quote}</blockquote>
                </div>
              )}
            </div>
            <div
              onMouseEnter={() => handleMenuItemHover('Launches')}
              onMouseLeave={handleMenuItemLeave}
            >
              <Link to="/launches" onClick={toggleMenu}>Launches</Link>
              {hoveredItem === 'Launches' && (
                <div className="preview-container">
                  <video autoPlay muted loop className="preview-video">
                    <source src={menuPreviews.Launches.video} type="video/mp4" />
                  </video>
                  <p>{menuPreviews.Launches.text}</p>
                  <blockquote>{menuPreviews.Launches.quote}</blockquote>
                </div>
              )}
            </div>
            <div
              onMouseEnter={() => handleMenuItemHover('Careers')}
              onMouseLeave={handleMenuItemLeave}
            >
              <Link to="/careers" onClick={toggleMenu}>Careers</Link>
              {hoveredItem === 'Careers' && (
                <div className="preview-container">
                  <img src={menuPreviews.Careers.image} alt="Careers Preview" />
                  <p>{menuPreviews.Careers.text}</p>
                  <blockquote>{menuPreviews.Careers.quote}</blockquote>
                </div>
              )}
            </div>
            <div
              onMouseEnter={() => handleMenuItemHover('Updates')}
              onMouseLeave={handleMenuItemLeave}
            >
              <Link to="/updates" onClick={toggleMenu}>Updates</Link>
              {hoveredItem === 'Updates' && (
                <div className="preview-container">
                  <img src={menuPreviews.Updates.image} alt="Updates Preview" />
                  <p>{menuPreviews.Updates.text}</p>
                  <blockquote>{menuPreviews.Updates.quote}</blockquote>
                </div>
              )}
            </div>
            <div
              onMouseEnter={() => handleMenuItemHover('Shop')}
              onMouseLeave={handleMenuItemLeave}
            >
              <Link to="/shop" onClick={toggleMenu}>Shop</Link>
              {hoveredItem === 'Shop' && (
                <div className="preview-container">
                  <img src={menuPreviews.Shop.image} alt="Shop Preview" />
                  <p>{menuPreviews.Shop.text}</p>
                  <blockquote>{menuPreviews.Shop.quote}</blockquote>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;