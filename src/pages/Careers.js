import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import './Careers.css';

const Careers = () => {
  useEffect(() => {
    gsap.from('.section-content', { opacity: 0, y: 50, duration: 1 });
  }, []);

  return (
    <section id="careers" className="section">
      <div className="section-content">
        <h2>Careers</h2>
        <p>Join our team to innovate in mineral exploration and space technology.</p>
        <img src="/careers-image.jpg" alt="Careers" className="section-image" />
      </div>
    </section>
  );
};

export default Careers;