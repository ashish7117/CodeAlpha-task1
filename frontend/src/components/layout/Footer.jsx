import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#1f2937', color: 'white' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '3rem 1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>E-Commerce</h3>
            <p style={{ color: '#d1d5db' }}>
              Your one-stop shop for all your needs. Quality products at competitive prices.
            </p>
          </div>
          
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/products" style={{ color: '#d1d5db', textDecoration: 'none' }}>
                  Products
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/about" style={{ color: '#d1d5db', textDecoration: 'none' }}>
                  About Us
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/contact" style={{ color: '#d1d5db', textDecoration: 'none' }}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Customer Service</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/help" style={{ color: '#d1d5db', textDecoration: 'none' }}>
                  Help Center
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/shipping" style={{ color: '#d1d5db', textDecoration: 'none' }}>
                  Shipping Info
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/returns" style={{ color: '#d1d5db', textDecoration: 'none' }}>
                  Returns
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Connect</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#" style={{ color: '#d1d5db', textDecoration: 'none' }}>
                  Facebook
                </a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#" style={{ color: '#d1d5db', textDecoration: 'none' }}>
                  Twitter
                </a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#" style={{ color: '#d1d5db', textDecoration: 'none' }}>
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div style={{ borderTop: '1px solid #374151', marginTop: '2rem', paddingTop: '2rem', textAlign: 'center' }}>
          <p style={{ color: '#d1d5db' }}>
            © 2025 E-Commerce. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 