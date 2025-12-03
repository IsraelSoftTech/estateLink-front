import React, { useState, useEffect } from 'react';
import './Technician.css';
import { 
  FiHome, FiUser, FiMenu, FiLogOut, FiBarChart2, FiTool, FiBell, 
  FiDollarSign, FiStar, FiCheckCircle, FiBriefcase, FiSettings
} from 'react-icons/fi';
import logo from '../assets/logo.png';

const Technician = ({ user, onLogout }) => {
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
    <div className="technician-dashboard">
      {/* Header */}
      <header className="technician-header">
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
            <button className="icon-button" title={`${user?.username || 'Technician'}`}>
              <FiUser className="profile-icon" />
            </button>
            <div className="dropdown-menu">
              <div className="user-info">
                <span className="user-name">{user?.fullName || user?.username || 'Technician'}</span>
                <span className="user-role">Technician</span>
              </div>
              <button className="logout-button" onClick={onLogout}>
                <FiLogOut className="logout-icon" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="technician-content">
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
              className={`nav-item ${activeMenu === 'My Services' ? 'active' : ''}`}
              onClick={() => setActiveMenu('My Services')}
            >
              <span className="nav-icon"><FiTool /></span>
              <span className="nav-text">My Services</span>
            </button>
            <button 
              className={`nav-item ${activeMenu === 'Work Requests' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Work Requests')}
            >
              <span className="nav-icon"><FiBriefcase /></span>
              <span className="nav-text">Work Requests</span>
            </button>
            <button 
              className={`nav-item ${activeMenu === 'Payments' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Payments')}
            >
              <span className="nav-icon"><FiDollarSign /></span>
              <span className="nav-text">Payments</span>
            </button>
            <button 
              className={`nav-item ${activeMenu === 'Ratings & Reviews' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Ratings & Reviews')}
            >
              <span className="nav-icon"><FiStar /></span>
              <span className="nav-text">Ratings & Reviews</span>
            </button>
            <button 
              className={`nav-item ${activeMenu === 'Profile Verification' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Profile Verification')}
            >
              <span className="nav-icon"><FiCheckCircle /></span>
              <span className="nav-text">Profile Verification</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <div className="welcome-section">
            <h1 className="welcome-title">Welcome to Technician Account</h1>
            <p className="welcome-subtitle">Manage your maintenance requests and schedules from here</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Technician;

