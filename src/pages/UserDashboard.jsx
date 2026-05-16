import React from 'react';
import { Package, ShieldCheck, Clock, Settings, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Dashboard.css'; // We will use a shared dashboard CSS

const UserDashboard = () => {
  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div className="dashboard-layout">
        <aside className="dashboard-sidebar glass">
          <div className="user-profile">
            <div className="avatar">JD</div>
            <div>
              <h3>John Doe</h3>
              <p>john.doe@example.com</p>
            </div>
          </div>
          <nav className="dashboard-nav">
            <a href="#" className="active"><Package size={18} /> Active Rentals</a>
            <a href="#"><Clock size={18} /> Rental History</a>
            <a href="#"><ShieldCheck size={18} /> Maintenance Requests</a>
            <a href="#"><Settings size={18} /> Account Settings</a>
          </nav>
        </aside>

        <main className="dashboard-main">
          <h2>Active Rentals</h2>
          
          <div className="rental-cards">
            {/* Mock Active Rental 1 */}
            <div className="rental-card glass">
              <div className="rental-header">
                <div>
                  <span className="rental-id">Order #RE834928</span>
                  <span className="rental-date">Started on 12 Mar 2026</span>
                </div>
                <div className="status-badge status-active">Active</div>
              </div>
              <div className="rental-body">
                <div className="rental-item-info">
                  <div className="rental-img">
                    <img src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e" alt="Sofa" />
                  </div>
                  <div>
                    <h4>Premium Leather Sofa (3 Seater)</h4>
                    <p className="tenure-info">6 Months Plan (Expires: 12 Sep 2026)</p>
                  </div>
                </div>
                <div className="rental-price-info">
                  <div>₹899<span>/mo</span></div>
                </div>
              </div>
              <div className="rental-actions">
                <button className="btn btn-secondary btn-sm">Request Maintenance</button>
                <button className="btn btn-primary btn-sm">Extend Tenure</button>
                <button className="btn outline btn-sm" style={{ color: 'var(--error)', borderColor: 'var(--error)' }}>Schedule Return</button>
              </div>
            </div>

            {/* Mock Active Rental 2 */}
            <div className="rental-card glass">
              <div className="rental-header">
                <div>
                  <span className="rental-id">Order #RE993421</span>
                  <span className="rental-date">Started on 05 Apr 2026</span>
                </div>
                <div className="status-badge status-active">Active</div>
              </div>
              <div className="rental-body">
                <div className="rental-item-info">
                  <div className="rental-img">
                    <img src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1" alt="TV" />
                  </div>
                  <div>
                    <h4>Smart UHD TV 55"</h4>
                    <p className="tenure-info">12 Months Plan (Expires: 05 Apr 2027)</p>
                  </div>
                </div>
                <div className="rental-price-info">
                  <div>₹1299<span>/mo</span></div>
                </div>
              </div>
              <div className="rental-actions">
                <button className="btn btn-secondary btn-sm">Request Maintenance</button>
                <button className="btn btn-primary btn-sm">Extend Tenure</button>
                <button className="btn outline btn-sm" style={{ color: 'var(--error)', borderColor: 'var(--error)' }}>Schedule Return</button>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;
