import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Truck, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const Checkout = () => {
  const { cart, cartTotal, depositTotal, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    deliveryDate: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate order processing
    setTimeout(() => {
      setIsSuccess(true);
      clearCart();
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="container checkout-success animate-fade-in">
        <div className="success-icon">
          <CheckCircle size={64} color="white" />
        </div>
        <h2>Order Confirmed!</h2>
        <p>Thank you for choosing RentEase. Your items will be delivered on the selected date.</p>
        <p className="order-id">Order ID: #RE{Math.floor(Math.random() * 1000000)}</p>
        <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
          Go to Dashboard
        </button>
      </div>
    );
  }

  if (cart.length === 0 && !isSuccess) {
    navigate('/catalog');
    return null;
  }

  return (
    <div className="container checkout-layout animate-fade-in">
      <div className="checkout-form-section">
        <h1 className="page-title">Checkout</h1>
        
        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="form-group-section">
            <h3><MapPin size={20} /> Delivery Details</h3>
            <div className="form-row">
              <div className="form-field">
                <label>Full Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="form-field">
                <label>Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required />
              </div>
            </div>
            <div className="form-field">
              <label>Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
            </div>
            <div className="form-field">
              <label>Delivery Address</label>
              <textarea name="address" value={formData.address} onChange={handleInputChange} required rows="3"></textarea>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>City</label>
                <select name="city" value={formData.city} onChange={handleInputChange} required>
                  <option value="">Select City</option>
                  <option value="mumbai">Mumbai</option>
                  <option value="delhi">Delhi</option>
                  <option value="bangalore">Bangalore</option>
                  <option value="hyderabad">Hyderabad</option>
                  <option value="pune">Pune</option>
                </select>
              </div>
              <div className="form-field">
                <label>Zip Code</label>
                <input type="text" name="zipCode" value={formData.zipCode} onChange={handleInputChange} required />
              </div>
            </div>
          </div>

          <div className="form-group-section">
            <h3><Truck size={20} /> Schedule Delivery</h3>
            <div className="form-field">
              <label>Preferred Delivery Date</label>
              <input type="date" name="deliveryDate" value={formData.deliveryDate} onChange={handleInputChange} required min={new Date().toISOString().split('T')[0]} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-large btn-block mt-4">
            Place Order & Pay ₹{cartTotal + depositTotal}
          </button>
        </form>
      </div>

      <div className="checkout-summary-section">
        <div className="summary-card glass">
          <h3>Order Overview</h3>
          <div className="checkout-items">
            {cart.map(item => (
              <div key={item.id} className="checkout-item">
                <div className="checkout-item-meta">
                  <span className="checkout-item-name">{item.product.name} x {item.quantity}</span>
                  <span className="checkout-item-tenure">({item.tenure} months plan)</span>
                </div>
                <span>₹{item.monthlyRent * item.quantity}</span>
              </div>
            ))}
          </div>
          
          <div className="summary-divider"></div>
          
          <div className="summary-row">
            <span>First Month Rent</span>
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
            <span>Total to Pay</span>
            <span className="total-amount-checkout">₹{cartTotal + depositTotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
