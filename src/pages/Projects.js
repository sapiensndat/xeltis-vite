import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import './Projects.css';

const Projects = () => {
  useEffect(() => {
    gsap.from('.project', { opacity: 0, y: 50, duration: 1, stagger: 0.3 });
  }, []);

  return (
    <section id="projects" className="section">
      <h2>Our Projects</h2>
      <div className="project">
        <h3>Nova7: AI-Driven Geospatial Intelligence</h3>
        <video controls className="project-video">
          <source src="/video1.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay"></div>
        <p>
          Nova7 is Xeltis's flagship AI-driven platform for real-time geospatial intelligence, delivering 80% accuracy and 1TB/month of satellite imagery. It supports applications in mining, agriculture, and disaster management, empowering industries with actionable insights.
        </p>
        <a href="/drc-report-2022-2024.pdf" target="_blank" rel="noreferrer" className="cta-button">
          View DRC Report
        </a>
      </div>
      <div className="project">
        <h3>DRC Mineral Exploration</h3>
        <img src="/drc-project-image.jpg" alt="DRC Project" className="project-image" />
        <p>
          Our landmark project in the Democratic Republic of Congo mapped 200 km² in Katanga, extracting $90K worth of minerals (cobalt, lithium). This initiative saved $15M in costs and supported 20,000 lives through jobs, schools, and clinics.
        </p>
      </div>
      <div className="project">
        <h3>MozGIS: Satellite Imagery for Mozambique</h3>
        <video controls className="project-video">
          <source src="/video2.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay"></div>
        <p>
          MozGIS delivers 1TB/month of satellite imagery for mining in Cabo Delgado, agriculture in Zambezia, and flood prediction in Sofala. Integrated via API, it provides real-time analytics for sustainable development in Mozambique.
        </p>
      </div>
      <div className="project">
        <h3>NSIP GeoTrace: Advancing Nova7</h3>
        <video controls className="project-video">
          <source src="/video3.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay"></div>
        <p>
          NSIP GeoTrace advances Nova7 from TRL 3 to 4, targeting £5M in UK contracts by 2027 with partners like BHP and Syngenta. It enhances AI accuracy to 90% for mineral and crop mapping, driving innovation in geospatial technology.
        </p>
      </div>
    </section>
  );
};

export default Projects;