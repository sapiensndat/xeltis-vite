import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Any terrain. Any mineral. Scanned from orbit in 45 seconds.</h1>
          <p>Sovereign Earth Intelligence & Asset Monitoring — AI-driven geospatial solutions for mining, agriculture, and disaster management.</p>
          <div className="buttons">
            <Link to="/nova7" className="btn">Explore Nova7</Link>
            <Link to="/contact" className="btn">Partner with Us</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="global-impact">
        <div className="container">
          <h2>Our Global Impact</h2>
          <div className="impact-grid">
            <div>
              <span className="impact-number">756</span>
              <p>Contracts ($K)</p>
            </div>
            <div>
              <span className="impact-number">12</span>
              <p>JORC & NI 43-101 Reports</p>
            </div>
            <div>
              <span className="impact-number">7</span>
              <p>Countries Active</p>
            </div>
            <div>
              <span className="impact-number">28</span>
              <p>Professionals Trained</p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="achievements">
        <div className="container">
          <h2>Our Signature Achievements</h2>
          <div className="achievement-grid">
            <div className="achievement-card">
              <img src="/nova7-image.jpg" alt="Nova7" />
              <h3>Nova7</h3>
              <p>Nova7 is Xeltis' flagship AI-driven platform, delivering real-time geospatial analytics with satellite imagery for mining, agriculture, and disaster management.</p>
              <Link to="/nova7">Learn More</Link>
            </div>
            <div className="achievement-card">
              <img src="/drc-project-image.jpg" alt="DRC" />
              <h3>DRC Mission</h3>
              <p>In the DRC, Xeltis mapped mineral-rich zones in Katanga, Maniema, and South Kivu — extracting millions in value and supporting thousands of local livelihoods.</p>
              <Link to="/projects">Learn More</Link>
            </div>
            <div className="achievement-card">
              <img src="/mozgis-project-image.jpg" alt="MozGIS" />
              <h3>MozGIS Mission</h3>
              <p>MozGIS delivers satellite imagery for mining in Cabo Delgado, agriculture in Zambezia, and flood prediction in Sofala, Mozambique.</p>
              <Link to="/projects">Learn More</Link>
            </div>
            <div className="achievement-card">
              <img src="/nsip-project-image.jpg" alt="NSIP GeoTrace" />
              <h3>NSIP GeoTrace</h3>
              <p>NSIP GeoTrace advances Nova7 from TRL 3 to 4, targeting £5M in UK contracts by 2027 with partners like BHP and Syngenta.</p>
              <Link to="/projects">Learn More</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mining Indaba Recognition */}
      <section className="about">
        <div className="container">
          <h2>Mining Indaba 2026 — Top 10 Champion</h2>
          <p>Xeltis was recognised among the Top 10 Champions at the 2026 Investing in African Mining Indaba in Cape Town — Africa's largest mining investment conference. A landmark recognition for deploying AI-powered satellite mineral intelligence across the continent.</p>
        </div>
      </section>

      {/* Training Stats */}
      <section className="global-impact">
        <div className="container">
          <h2>Client Results</h2>
          <div className="impact-grid">
            <div>
              <span className="impact-number">100%</span>
              <p>Clients Recommend Us</p>
            </div>
            <div>
              <span className="impact-number">76%</span>
              <p>Satisfaction Rate</p>
            </div>
            <div>
              <span className="impact-number">28</span>
              <p>Mining Professionals Certified</p>
            </div>
            <div>
              <span className="impact-number">67%</span>
              <p>Skills Applied in Field</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Gallery */}
      <section className="video-gallery">
        <div className="container">
          <h2>Video Gallery</h2>
          <div className="video-grid">
            <div className="video-item">
              <video poster="/video1-placeholder.jpg" controls>
                <source src="/video1.mp4" type="video/mp4" />
              </video>
              <div className="video-overlay">
                <h3>Nova7 in Action</h3>
                <Link to="/nova7">Learn More</Link>
              </div>
            </div>
            <div className="video-item">
              <video poster="/video2-placeholder.jpg" controls>
                <source src="/video2.mp4" type="video/mp4" />
              </video>
              <div className="video-overlay">
                <h3>MozGIS Satellite Imagery</h3>
                <Link to="/projects">Learn More</Link>
              </div>
            </div>
            <div className="video-item">
              <video poster="/video3-placeholder.jpg" controls>
                <source src="/video3.mp4" type="video/mp4" />
              </video>
              <div className="video-overlay">
                <h3>DRC Field Operations</h3>
                <Link to="/projects">Learn More</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about">
        <div className="container">
          <h2>Get Your JORC or NI 43-101 Report</h2>
          <p>Scan any terrain from orbit and receive a compliant mineral intelligence report within hours.</p>
          <div className="buttons" style={{ marginTop: '1.5rem' }}>
            <Link to="/contact" className="btn">Done For Me</Link>
            <a href="https://app.xeltis.org" target="_blank" rel="noreferrer" className="btn">Do It Myself</a>
          </div>
        </div>
      </section>

      {/* Play Store Download */}
      <section className="playstore-section">
        <div className="container">
          <div className="playstore-inner">
            <div className="playstore-text">
              <h2>Take Xeltis Everywhere</h2>
              <p>Access your mineral intelligence, JORC reports, satellite scans, and project dashboards — anywhere, anytime. Download the Xeltis app on Google Play and manage your earth intelligence from your pocket.</p>
              <a
                href="https://play.google.com/store/apps/details?id=org.xeltis.app"
                target="_blank"
                rel="noreferrer"
                className="playstore-btn"
              >
                <svg width="32" height="32" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3.18 23.07c-.27-.16-.44-.45-.44-.79V1.72c0-.34.17-.63.44-.79l11.4 11.07-11.4 11.07z" fill="#4CAF50"/>
                  <path d="M18.5 13.57l-2.46 1.42-3.46-3.36 3.46-3.36 2.46 1.42c.7.4.7 1.47 0 1.88z" fill="#FFB300"/>
                  <path d="M3.18 23.07l11.4-11.07 2.46 2.38-11.4 6.6c-.16.09-.32.13-.46.09z" fill="#F44336"/>
                  <path d="M3.18.93c.14-.04.3 0 .46.09l11.4 6.6-2.46 2.38L3.18.93z" fill="#2196F3"/>
                </svg>
                <span className="playstore-label">
                  <small>Download on</small>
                  Google Play
                </span>
              </a>
            </div>
            <div className="playstore-mockup">
              <div className="phone-frame">
                <div className="phone-screen">
                  <span>XELTIS</span>
                  <small>Earth Intelligence App</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
