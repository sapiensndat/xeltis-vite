import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import './Launches.css';

const Launches = () => {
  useEffect(() => {
    gsap.from('.section-content', { opacity: 0, y: 50, duration: 1 });
  }, []);

  return (
    <section id="launches" className="section">
      <div className="section-content">
        <h2>Launches</h2>
        <p>Stay tuned for our upcoming launches and space missions.</p>
      </div>
    </section>
  );
};

export default Launches;