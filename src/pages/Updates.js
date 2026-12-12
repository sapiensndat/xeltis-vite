import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import './Updates.css';

const Updates = () => {
  useEffect(() => {
    gsap.from('.section-content', { opacity: 0, y: 50, duration: 1 });
  }, []);

  return (
    <section id="updates" className="section">
      <div className="section-content">
        <h2>Updates</h2>
        <p>Latest news and updates from Xeltis.</p>
        <img src="/updates-image.jpg" alt="Updates" className="section-image" />
      </div>
    </section>
  );
};

export default Updates;