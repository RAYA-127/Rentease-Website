import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { allProducts } from '../data/mockData';
import { Star, ShieldCheck, Truck, RotateCcw, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = allProducts.find(p => p.id === id);
  
  const [tenure, setTenure] = useState(6);
  const [quantity, setQuantity] = useState(1);
  
  if (!product) {
    return (
      <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/catalog" className="btn btn-primary" style={{ marginTop: '1rem' }}>Back to Catalog</Link>
      </div>
    );
  }

  const tenureOptions = [3, 6, 9, 12, 24];
  
  // Calculate price based on tenure (longer tenure = cheaper monthly rent)
  const calculatePrice = (basePrice, months) => {
    let discount = 0;
    if (months === 6) discount = 0.05;
    if (months === 9) discount = 0.10;
    if (months === 12) discount = 0.15;
    if (months === 24) discount = 0.25;
    
    return Math.floor(basePrice * (1 - discount));
  };

  const monthlyRent = calculatePrice(product.price, tenure);

  return (
    <div className="container product-details-layout animate-fade-in">
      <div className="product-gallery">
        <div className="main-image-wrapper">
          <img src={product.image} alt={product.name} className="main-image" />
        </div>
      </div>
      
      <div className="product-info-panel">
        <div className="badge">{product.category}</div>
        <h1 className="product-title">{product.name}</h1>
        
        <div className="product-meta">
          <div className="rating-badge">
            <Star size={16} fill="currentColor" color="var(--warning)" />
            <span>{product.rating}</span>
          </div>
          <span className="reviews-link">{product.reviews} reviews</span>
        </div>
        
        <div className="price-section">
          <div className="rent-box">
            <span className="price-label">Monthly Rent</span>
            <div className="price-value">
              ₹{monthlyRent}<span>/mo</span>
            </div>
          </div>
          <div className="deposit-box">
            <span className="price-label">Refundable Deposit</span>
            <div className="deposit-value">₹{product.deposit}</div>
          </div>
        </div>

        <div className="tenure-section">
          <div className="section-heading">Select Tenure (Months)</div>
          <div className="tenure-options">
            {tenureOptions.map(months => (
              <button 
                key={months}
                className={`tenure-btn ${tenure === months ? 'active' : ''}`}
                onClick={() => setTenure(months)}
              >
                {months}
              </button>
            ))}
          </div>
          <p className="tenure-hint">Longer tenure gets you a better monthly price!</p>
        </div>

        <div className="actions-section">
          <div className="quantity-selector">
            <button 
              className="qty-btn" 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <Minus size={18} />
            </button>
            <span className="qty-value">{quantity}</span>
            <button 
              className="qty-btn" 
              onClick={() => setQuantity(quantity + 1)}
            >
              <Plus size={18} />
            </button>
          </div>
          
          <button 
            className="btn btn-primary btn-large flex-1 checkout-btn"
            onClick={() => {
              addToCart(product, quantity, tenure, monthlyRent);
              navigate('/cart');
            }}
          >
            <ShoppingCart size={20} /> Add to Cart
          </button>
        </div>

        <div className="benefits-section">
          <div className="benefit-item">
            <Truck size={24} className="benefit-icon" />
            <div>
              <h4>Free Delivery & Installation</h4>
              <p>Within 72 hours</p>
            </div>
          </div>
          <div className="benefit-item">
            <ShieldCheck size={24} className="benefit-icon" />
            <div>
              <h4>Free Maintenance</h4>
              <p>Yearly cleaning & fixing</p>
            </div>
          </div>
          <div className="benefit-item">
            <RotateCcw size={24} className="benefit-icon" />
            <div>
              <h4>Free Relocation</h4>
              <p>When you move to a new place</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
