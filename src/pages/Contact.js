import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import './Contact.css';

const Contact = () => {
  useEffect(() => {
    gsap.from('.section', { opacity: 0, y: 50, duration: 1 });
    gsap.from('.contact-form input, .contact-form textarea, .contact-form button', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      stagger: 0.2,
      delay: 0.5,
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add form submission logic here (e.g., send to an email API)
    alert('Form submitted! We will get back to you soon.');
  };

  return (
    <section id="contact" className="section">
      <h2>Contact Us</h2>
      <p>Reach out for partnerships, inquiries, or to learn more about our projects.</p>
      <img src="/contact-image.jpg" alt="Contact Us" className="section-image" />
      <form className="contact-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Message" required></textarea>
        <button type="submit" className="cta-button">Send Message</button>
      </form>
      <p>Or email us directly at: <a href="mailto:info@xeltis.com" className="email-link">info@xeltis.com</a></p>
    </section>
  );
};

export default Contact;