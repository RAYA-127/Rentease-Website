import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, depositTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container empty-cart animate-fade-in">
        <div className="empty-cart-icon">
          <ShoppingBag size={64} />
        </div>
        <h2>Your Cart is Empty</h2>
        <p>Looks like you haven't added anything to your cart yet.</p>
        <Link to="/catalog" className="btn btn-primary btn-large" style={{ marginTop: '2rem' }}>
          Start Exploring
        </Link>
      </div>
    );
  }

  return (
    <div className="container cart-layout animate-fade-in">
      <div className="cart-items-section">
        <h1 className="page-title">Shopping Cart ({cart.length} Items)</h1>
        
        <div className="cart-items-list">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">
                <img src={item.product.image} alt={item.product.name} />
              </div>
              
              <div className="cart-item-details">
                <div className="cart-item-header">
                  <h3><Link to={`/product/${item.product.id}`}>{item.product.name}</Link></h3>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    <Trash2 size={18} />
                  </button>
                </div>
                
                <div className="cart-item-meta">
                  <span className="tenure-badge">{item.tenure} Months Plan</span>
                  <span className="deposit-info">Deposit: ₹{item.product.deposit * item.quantity}</span>
                </div>
                
                <div className="cart-item-footer">
                  <div className="quantity-selector">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={16} /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={16} /></button>
                  </div>
                  <div className="item-price">
                    ₹{item.monthlyRent * item.quantity}<span>/mo</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="cart-summary-section">
        <div className="summary-card glass">
          <h3>Order Summary</h3>
          
          <div className="summary-row">
            <span>Monthly Rent</span>
            <span>₹{cartTotal}</span>
          </div>
          <div className="summary-row">
            <span>Refundable Deposit</span>
            <span>₹{depositTotal}</span>
          </div>
          <div className="summary-row">
            <span>Delivery & Installation</span>
            <span className="free-text">FREE</span>
          </div>
          
          <div className="summary-divider"></div>
          
          <div className="summary-row total-row">
            <span>Total Payable Now</span>
            <div className="total-amount">
              <div>₹{cartTotal + depositTotal}</div>
              <small>(1st Month Rent + Deposit)</small>
            </div>
          </div>
          
          <button 
            className="btn btn-primary checkout-btn" 
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
