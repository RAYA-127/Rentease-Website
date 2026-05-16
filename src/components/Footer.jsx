import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section brand-section">
          <Link to="/" className="footer-brand">
            Rent<span>Ease</span>
          </Link>
          <p className="footer-desc">
            Your premium destination for renting stylish furniture and essential home appliances. Flexible plans, affordable pricing.
          </p>
          <div className="social-links">
            <a href="#" className="social-link" style={{fontSize: '0.875rem', fontWeight: 'bold'}}>FB</a>
            <a href="#" className="social-link" style={{fontSize: '0.875rem', fontWeight: 'bold'}}>TW</a>
            <a href="#" className="social-link" style={{fontSize: '0.875rem', fontWeight: 'bold'}}>IG</a>
          </div>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/catalog">Catalog</Link></li>
            <li><Link to="/how-it-works">How it Works</Link></li>
            <li><Link to="/pricing">Pricing Plans</Link></li>
            <li><Link to="/faq">FAQs</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Categories</h4>
          <ul className="footer-links">
            <li><Link to="/catalog?category=furniture">Furniture</Link></li>
            <li><Link to="/catalog?category=appliances">Appliances</Link></li>
            <li><Link to="/catalog?category=electronics">Electronics</Link></li>
            <li><Link to="/catalog?category=fitness">Fitness</Link></li>
          </ul>
        </div>

        <div className="footer-section contact-section">
          <h4 className="footer-heading">Contact Us</h4>
          <ul className="footer-links">
            <li><MapPin size={18} /> 123 Rental Street, Cityville</li>
            <li><Phone size={18} /> +1 (800) 123-4567</li>
            <li><Mail size={18} /> support@rentease.com</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} RentEase. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
