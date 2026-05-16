import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        <button className="wishlist-btn" aria-label="Add to wishlist">
          <Heart size={18} />
        </button>
        <div className="product-category-badge">{product.category}</div>
      </div>
      <div className="product-info">
        <div className="product-rating">
          <Star size={16} className="star-icon" fill="currentColor" />
          <span>{product.rating}</span>
          <span className="reviews-count">({product.reviews})</span>
        </div>
        <h3 className="product-name">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="product-pricing">
          <div className="price-block">
            <span className="rent-price">₹{product.price}</span>
            <span className="price-period">/mo</span>
          </div>
          <div className="deposit-block">
            <span className="deposit-label">Deposit:</span>
            <span className="deposit-price">₹{product.deposit}</span>
          </div>
        </div>
        <div className="product-actions">
          <Link to={`/product/${product.id}`} className="btn btn-secondary btn-sm">
            View Details
          </Link>
          <button className="btn btn-primary btn-sm flex-1">
            <ShoppingCart size={16} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
