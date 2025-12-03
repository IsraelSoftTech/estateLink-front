import React, { useState, useEffect } from 'react';
import './Council.css';
import { 
  FiHome, FiUser, FiMenu, FiLogOut, FiBarChart2, FiCheckCircle, FiFileText, 
  FiShield, FiMapPin, FiAlertCircle, FiTrendingUp, FiSettings, FiMessageCircle
} from 'react-icons/fi';
import logo from '../assets/logo.png';

const Council = ({ user, onLogout }) => {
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
    <div className="council-dashboard">
      {/* Header */}
      <header className="council-header">
        <div className="council-header-left">
          <button 
            className="council-menu-toggle" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <FiMenu />
          </button>
          <div className="council-logo-container">
            <img src={logo} alt="estateLink" className="council-logo" />
            <h1 className="council-app-name">estateLink</h1>
          </div>
        </div>
        <div className="council-header-right">
          <div className="council-profile-dropdown">
            <button className="council-icon-button" title={`${user?.username || 'Council Official'}`}>
              <FiUser className="council-profile-icon" />
            </button>
            <div className="council-dropdown-menu">
              <div className="council-user-info">
                <span className="council-user-name">{user?.fullName || user?.username || 'Council Official'}</span>
                <span className="council-user-role">Council Official</span>
              </div>
              <button className="council-logout-button" onClick={onLogout}>
                <FiLogOut className="council-logout-icon" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="council-content">
        {/* Sidebar */}
        <aside className={`council-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <nav className="council-sidebar-nav">
            <button 
              className={`council-nav-item ${activeMenu === 'Dashboard' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Dashboard')}
            >
              <span className="council-nav-icon"><FiBarChart2 /></span>
              <span className="council-nav-text">Dashboard</span>
            </button>
            <button 
              className={`council-nav-item ${activeMenu === 'Verification' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Verification')}
            >
              <span className="council-nav-icon"><FiCheckCircle /></span>
              <span className="council-nav-text">Verification</span>
            </button>
            <button 
              className={`council-nav-item ${activeMenu === 'Fraud & Compliance' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Fraud & Compliance')}
            >
              <span className="council-nav-icon"><FiAlertCircle /></span>
              <span className="council-nav-text">Fraud & Compliance</span>
            </button>
            <button 
              className={`council-nav-item ${activeMenu === 'Messaging' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Messaging')}
            >
              <span className="council-nav-icon"><FiFileText /></span>
              <span className="council-nav-text">Messaging</span>
            </button>
            <button 
              className={`council-nav-item ${activeMenu === 'Profile' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Profile')}
            >
              <span className="council-nav-icon"><FiSettings /></span>
              <span className="council-nav-text">Profile</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="council-main-content">
          <div className="council-welcome-section">
            <h1 className="council-welcome-title">Welcome to Council Official Account</h1>
            <p className="council-welcome-subtitle">Manage property verifications and compliance from here</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Council;

