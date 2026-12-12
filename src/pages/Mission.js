import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import './Mission.css';

const Mission = () => {
  useEffect(() => {
    gsap.from('.section', { opacity: 0, y: 50, duration: 1 });
  }, []);

  return (
    <section id="mission" className="section">
      <h2>Our Mission</h2>
      <p>
        At Xeltis, we are dedicated to pioneering sustainable mineral exploration and advancing space-based energy solutions. Our mission is to harness AI-driven analytics and innovative technology to empower industries and communities, ensuring a resilient and sustainable future.
      </p>
    </section>
  );
};

export default Mission;