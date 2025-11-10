import './About.css';

function About() {
  return (
    <div className="about-container">
      <div className="about-content">
        <div className="about-card">
          <h1 className="about-title">About Us 🚀</h1>
          
          <div className="about-section">
            <h2>Our Mission</h2>
            <p>
              We're dedicated to creating amazing experiences for our users. 
              Our platform combines cutting-edge technology with user-friendly 
              design to deliver exceptional results.
            </p>
          </div>

          <div className="about-section">
            <h2>What We Do</h2>
            <p>
              Our application provides secure authentication and a seamless 
              user experience. We prioritize your security and privacy while 
              ensuring you have access to powerful features.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🔒</div>
              <h3>Secure</h3>
              <p>Enterprise-grade security</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">⚡</div>
              <h3>Fast</h3>
              <p>Lightning-fast performance</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🎨</div>
              <h3>Beautiful</h3>
              <p>Stunning user interface</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📱</div>
              <h3>Responsive</h3>
              <p>Works on all devices</p>
            </div>
          </div>

          <div className="about-section">
            <h2>Get In Touch</h2>
            <p>
              Have questions or feedback? We'd love to hear from you!
            </p>
            <button className="contact-btn">Contact Us</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;