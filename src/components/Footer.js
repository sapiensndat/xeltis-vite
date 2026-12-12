import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-links">
        <Link to="/privacy-policy">Privacy</Link>
        <Link to="/contact">Contact</Link>
        <a href="mailto:sapiens@xeltis.org">sapiens@xeltis.org</a>
        <a href="tel:+12022475623">+1 202 247 5623</a>
      </div>
      <div className="social-links">
        <a href="https://twitter.com/xeltis" target="_blank" rel="noreferrer">Twitter</a>
        <a href="https://www.linkedin.com/company/xeltis" target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
      <p>© 2026 Xeltis Ltd. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
