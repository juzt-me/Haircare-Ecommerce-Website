import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>NaturalCare</h3>
            <p>Premium haircare products crafted with natural ingredients for healthy, beautiful hair.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Twitter">🐦</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Products</h4>
            <ul>
              <li><a href="#">Shampoo & Conditioner</a></li>
              <li><a href="#">Hair Oils & Serums</a></li>
              <li><a href="#">Hair Masks & Treatments</a></li>
              <li><a href="#">Styling Products</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Customer Care</h4>
            <ul>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Shipping Info</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Newsletter</h4>
            <p>Subscribe for hair care tips and exclusive offers</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button className="btn btn-primary">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 NaturalCare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;