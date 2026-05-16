import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, Clock, Sofa, Monitor, Tv, Activity, Star } from 'lucide-react';
import { categories, featuredProducts } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import './Home.css';

// Icon mapping helper
const IconMap = { Sofa, Monitor, Tv, Activity };

const Home = () => {
  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <section className="container">
        <div className="hero-section">
          <img 
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=2000&q=80" 
            alt="Beautiful interior" 
            className="hero-bg"
          />
          <div className="hero-content animate-fade-in">
            <h1 className="hero-title">Rent Premium Furniture & Appliances</h1>
            <p className="hero-subtitle">
              Transform your space without the commitment. Affordable monthly plans, free delivery, and premium quality items curated for you.
            </p>
            <div className="hero-actions">
              <Link to="/catalog" className="btn btn-primary">
                Explore Catalog <ArrowRight size={18} />
              </Link>
              <Link to="/how-it-works" className="btn btn-secondary">
                How It Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works / Features */}
      <section className="container">
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <Sofa size={36} />
            </div>
            <h3 className="feature-title">1. Choose Your Items</h3>
            <p className="feature-desc">Browse our curated collection of premium furniture and appliances.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <Clock size={36} />
            </div>
            <h3 className="feature-title">2. Select Your Tenure</h3>
            <p className="feature-desc">Flexible plans from 3 to 24 months. Longer tenure means lower rent.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <Truck size={36} />
            </div>
            <h3 className="feature-title">3. Free Delivery</h3>
            <p className="feature-desc">We deliver and install everything right at your doorstep, for free.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <ShieldCheck size={36} />
            </div>
            <h3 className="feature-title">4. Free Maintenance</h3>
            <p className="feature-desc">Enjoy peace of mind with our free maintenance and repair services.</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          {categories.map((category) => {
            const Icon = IconMap[category.icon];
            return (
              <Link to={`/catalog?category=${category.id}`} key={category.id} className="category-card">
                <img src={category.image} alt={category.name} className="category-img" />
                <div className="category-overlay"></div>
                <div className="category-content">
                  <div className="category-header">
                    <span className="category-icon"><Icon size={20} color="white" /></span>
                    <span className="category-name">{category.name}</span>
                  </div>
                  <p className="category-desc">{category.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="container pb-5">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem' }}>
          <h2 className="section-title" style={{ marginBottom: 0 }}>Featured Products</h2>
          <Link to="/catalog" className="btn btn-secondary btn-sm" style={{ alignSelf: 'center' }}>
            View All
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
