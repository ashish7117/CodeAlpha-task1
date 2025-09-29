import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(to right, #2563eb, #9333ea)', color: 'white' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '6rem 1rem' }}>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
              Welcome to E-Commerce
            </h1>
            <p style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>
              Discover amazing products at unbeatable prices
            </p>
            <Link
              to="/products"
              style={{
                backgroundColor: 'white',
                color: '#2563eb',
                padding: '0.75rem 2rem',
                borderRadius: '0.5rem',
                fontSize: '1.125rem',
                fontWeight: '600',
                textDecoration: 'none',
                display: 'inline-block'
              }}
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '4rem 0', backgroundColor: '#f9fafb' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#111827', marginBottom: '1rem' }}>
              Why Choose Us?
            </h2>
            <p style={{ fontSize: '1.125rem', color: '#6b7280' }}>
              We provide the best shopping experience with quality products and excellent service
            </p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                backgroundColor: '#dbeafe', 
                width: '4rem', 
                height: '4rem', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1rem' 
              }}>
                <span style={{ fontSize: '2rem' }}>🚚</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>Fast Shipping</h3>
              <p style={{ color: '#6b7280' }}>Free shipping on orders over $50</p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                backgroundColor: '#dcfce7', 
                width: '4rem', 
                height: '4rem', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1rem' 
              }}>
                <span style={{ fontSize: '2rem' }}>✅</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>Quality Guarantee</h3>
              <p style={{ color: '#6b7280' }}>30-day money back guarantee</p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                backgroundColor: '#f3e8ff', 
                width: '4rem', 
                height: '4rem', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1rem' 
              }}>
                <span style={{ fontSize: '2rem' }}>🛠️</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>24/7 Support</h3>
              <p style={{ color: '#6b7280' }}>Round the clock customer support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '4rem 0', backgroundColor: '#2563eb', color: 'white' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            Ready to Start Shopping?
          </h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>
            Join thousands of satisfied customers
          </p>
          <Link
            to="/register"
            style={{
              backgroundColor: 'white',
              color: '#2563eb',
              padding: '0.75rem 2rem',
              borderRadius: '0.5rem',
              fontSize: '1.125rem',
              fontWeight: '600',
              textDecoration: 'none',
              display: 'inline-block'
            }}
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home; 