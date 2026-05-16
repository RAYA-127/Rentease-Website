import React, { useState } from 'react';
import { BarChart3, Users, Box, AlertOctagon, PackageSearch, PenTool } from 'lucide-react';
import { allProducts } from '../data/mockData';
import './Dashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('inventory');

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div className="dashboard-layout">
        
        <aside className="dashboard-sidebar glass">
          <div className="user-profile">
            <div className="avatar" style={{ backgroundColor: 'var(--text-main)' }}>A</div>
            <div>
              <h3>Admin User</h3>
              <p>admin@rentease.com</p>
            </div>
          </div>
          <nav className="dashboard-nav">
            <a href="#" className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}><BarChart3 size={18} /> Overview</a>
            <a href="#" className={activeTab === 'inventory' ? 'active' : ''} onClick={() => setActiveTab('inventory')}><Box size={18} /> Inventory</a>
            <a href="#" className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}><PackageSearch size={18} /> Orders & Rentals</a>
            <a href="#" className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}><Users size={18} /> Customers</a>
            <a href="#" className={activeTab === 'disputes' ? 'active' : ''} onClick={() => setActiveTab('disputes')}><AlertOctagon size={18} /> Disputes & Claims</a>
          </nav>
        </aside>

        <main className="dashboard-main">
          {activeTab === 'overview' && (
            <>
              <h2>Platform Overview</h2>
              <div className="admin-stats-grid">
                <div className="stat-card glass">
                  <div className="stat-icon"><BarChart3 size={24} /></div>
                  <div className="stat-info">
                    <p>Total Revenue (MRR)</p>
                    <h3>₹452,000</h3>
                  </div>
                </div>
                <div className="stat-card glass">
                  <div className="stat-icon"><Box size={24} /></div>
                  <div className="stat-info">
                    <p>Active Rentals</p>
                    <h3>1,204</h3>
                  </div>
                </div>
                <div className="stat-card glass">
                  <div className="stat-icon"><Users size={24} /></div>
                  <div className="stat-info">
                    <p>Total Customers</p>
                    <h3>856</h3>
                  </div>
                </div>
                <div className="stat-card glass">
                  <div className="stat-icon"><AlertOctagon size={24} /></div>
                  <div className="stat-info">
                    <p>Open Disputes</p>
                    <h3>14</h3>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'inventory' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2>Inventory Management</h2>
                <button className="btn btn-primary"><PenTool size={16} /> Add New Product</button>
              </div>
              
              <div className="glass" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--surface-hover)' }}>
                      <th style={{ padding: '1rem' }}>Product ID</th>
                      <th style={{ padding: '1rem' }}>Product Name</th>
                      <th style={{ padding: '1rem' }}>Category</th>
                      <th style={{ padding: '1rem' }}>Monthly Rent</th>
                      <th style={{ padding: '1rem' }}>Status</th>
                      <th style={{ padding: '1rem' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allProducts.map((p, idx) => (
                      <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '1rem' }}>{p.id}</td>
                        <td style={{ padding: '1rem', fontWeight: '500' }}>{p.name}</td>
                        <td style={{ padding: '1rem', textTransform: 'capitalize' }}>{p.category}</td>
                        <td style={{ padding: '1rem' }}>₹{p.price}</td>
                        <td style={{ padding: '1rem' }}>
                          <span className="status-badge" style={{ backgroundColor: idx % 3 === 0 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)', color: idx % 3 === 0 ? 'var(--error)' : 'var(--success)' }}>
                            {idx % 3 === 0 ? 'Out of Stock' : 'Available'}
                          </span>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <button className="btn outline btn-sm" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </main>

      </div>
    </div>
  );
};

export default AdminDashboard;
