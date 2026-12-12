import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import './Shop.css';

const Shop = () => {
  useEffect(() => {
    gsap.from('.section', { opacity: 0, y: 50, duration: 1 });
  }, []);

  return (
    <section id="shop" className="section">
      <h2>Shop</h2>
      <p>Explore our geospatial intelligence products and services.</p>
      <img src="/shop-image.jpg" alt="Shop" className="section-image" />
      <p>Coming soon: Subscriptions for Nova7 mineral data analytics, satellite imagery packages, and disaster management tools.</p>
      <a href="/contact" className="cta-button">Get Notified</a>
    </section>
  );
};

export default Shop;