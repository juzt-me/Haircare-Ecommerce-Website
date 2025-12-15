import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>About NaturalCare</h2>
            <p>We believe in the power of nature to nourish and transform your hair. Our premium haircare products are crafted with carefully selected natural ingredients that have been trusted for generations.</p>
            <p>From organic oils to botanical extracts, every product in our collection is designed to provide your hair with the nutrients it needs to look and feel its best.</p>
            <div className="about-features">
              <div className="feature">
                <span className="feature-icon">🌿</span>
                <h4>100% Natural</h4>
                <p>Pure ingredients from nature</p>
              </div>
              <div className="feature">
                <span className="feature-icon">🧪</span>
                <h4>Scientifically Tested</h4>
                <p>Proven effective formulations</p>
              </div>
              <div className="feature">
                <span className="feature-icon">♻️</span>
                <h4>Eco-Friendly</h4>
                <p>Sustainable packaging</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img src="/natural-ingredients.jpg" alt="Natural haircare ingredients" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;