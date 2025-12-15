import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="fade-in-up">Nourish Your Hair Naturally</h1>
            <p className="fade-in-up">Discover premium haircare products crafted with natural ingredients for healthy, beautiful hair.</p>
            <div className="hero-buttons fade-in-up">
              <button className="btn btn-primary">Shop Now</button>
              <button className="btn btn-secondary">Learn More</button>
            </div>
          </div>
          <div className="hero-image">
            <img src="/natural-ingredients.jpg" alt="Natural hair care ingredients and products" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;