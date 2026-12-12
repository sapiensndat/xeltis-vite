import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import './Impact.css';

const Impact = () => {
  useEffect(() => {
    gsap.from('.section', { opacity: 0, y: 50, duration: 1 });
  }, []);

  return (
    <section id="impact" className="section">
      <h2>World Disaster Center Partnership</h2>
      <p>Collaborating with the World Disaster Center to build disaster-resilient futures using our Michael platform for real-time disaster monitoring.</p>
      <video controls className="section-video">
        <source src="/video3.mp4" type="video/mp4" />
      </video>
      <a href="https://worlddisastercenter.org" target="_blank" rel="noreferrer" className="cta-button">
        Learn More
      </a>
    </section>
  );
};

export default Impact;