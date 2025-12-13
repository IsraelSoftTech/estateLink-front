import React, { useState, useEffect } from 'react';
import './Landlord.css';
import { 
  FiHome, FiUser, FiMenu, FiLogOut, FiBarChart2, FiDollarSign, FiMessageCircle, 
  FiCheckCircle, FiTrendingUp, FiEdit, FiCreditCard, FiMail, FiEye, FiMapPin
} from 'react-icons/fi';
import logo from '../assets/logo.png';
import LordProp from './LordProp';

const Landlord = ({ user, onLogout }) => {
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('Dashboard');

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader">
          <div className="loader-circle"></div>
          <div className="loader-circle"></div>
          <div className="loader-circle"></div>
        </div>
        <div className="loader-text">estateLink</div>
      </div>
    );
  }

  return (
    <div className="landlord-dashboard">
      {/* Header */}
      <header className="landlord-header">
        <div className="header-left">
          <button 
            className="menu-toggle" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <FiMenu />
          </button>
          <div className="logo-container">
            <img src={logo} alt="estateLink" className="logo" />
            <h1 className="app-name">estateLink</h1>
          </div>
        </div>
        <div className="header-right">
          <div className="profile-dropdown">
            <button className="icon-button" title={`${user?.username || 'Landlord'}`}>
              <FiUser className="profile-icon" />
            </button>
            <div className="dropdown-menu">
              <div className="user-info">
                <span className="user-name">{user?.fullName || user?.username || 'Landlord'}</span>
                <span className="user-role">Landlord</span>
              </div>
              <button className="logout-button" onClick={onLogout}>
                <FiLogOut className="logout-icon" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="landlord-content">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          <nav className="sidebar-nav">
            <button 
              className={`nav-item ${activeMenu === 'Dashboard' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Dashboard')}
            >
              <span className="nav-icon"><FiBarChart2 /></span>
              <span className="nav-text">Dashboard</span>
            </button>
            <button 
              className={`nav-item ${activeMenu === 'Property Management' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Property Management')}
            >
              <span className="nav-icon"><FiHome /></span>
              <span className="nav-text">Property Management</span>
            </button>
            <button 
              className={`nav-item ${activeMenu === 'Payment & Subscription' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Payment & Subscription')}
            >
              <span className="nav-icon"><FiDollarSign /></span>
              <span className="nav-text">Payment & Subscription</span>
            </button>
            <button 
              className={`nav-item ${activeMenu === 'Leads & Messaging' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Leads & Messaging')}
            >
              <span className="nav-icon"><FiMessageCircle /></span>
              <span className="nav-text">Leads & Messaging</span>
            </button>
            <button 
              className={`nav-item ${activeMenu === 'Profile & Verification' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Profile & Verification')}
            >
              <span className="nav-icon"><FiCheckCircle /></span>
              <span className="nav-text">Profile & Verification</span>
            </button>
            <button 
              className={`nav-item ${activeMenu === 'Reports' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Reports')}
            >
              <span className="nav-icon"><FiTrendingUp /></span>
              <span className="nav-text">Reports</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {activeMenu === 'Property Management' ? (
            <LordProp user={user} />
          ) : (
            <div className="welcome-section">
              <h1 className="welcome-title">Welcome to Landlord Account</h1>
              <p className="welcome-subtitle">Manage your properties and tenants from here</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Landlord;

