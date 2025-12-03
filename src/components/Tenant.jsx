import React, { useState, useEffect } from 'react';
import './Tenant.css';
import { 
  FiHome, FiUser, FiMenu, FiLogOut, FiBarChart2, FiSearch, FiDollarSign, 
  FiMessageCircle, FiStar, FiSettings, FiCalendar, FiHeart, FiEye
} from 'react-icons/fi';
import logo from '../assets/logo.png';

const Tenant = ({ user, onLogout }) => {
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
    <div className="tenant-dashboard">
      {/* Header */}
      <header className="tenant-header">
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
            <button className="icon-button" title={`${user?.username || 'Tenant'}`}>
              <FiUser className="profile-icon" />
            </button>
            <div className="dropdown-menu">
              <div className="user-info">
                <span className="user-name">{user?.fullName || user?.username || 'Tenant'}</span>
                <span className="user-role">Tenant</span>
              </div>
              <button className="logout-button" onClick={onLogout}>
                <FiLogOut className="logout-icon" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="tenant-content">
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
              className={`nav-item ${activeMenu === 'Property Search' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Property Search')}
            >
              <span className="nav-icon"><FiSearch /></span>
              <span className="nav-text">Property Search</span>
            </button>
            <button 
              className={`nav-item ${activeMenu === 'Payments & Subscription' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Payments & Subscription')}
            >
              <span className="nav-icon"><FiDollarSign /></span>
              <span className="nav-text">Payments & Subscription</span>
            </button>
            <button 
              className={`nav-item ${activeMenu === 'Bookings & Messages' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Bookings & Messages')}
            >
              <span className="nav-icon"><FiMessageCircle /></span>
              <span className="nav-text">Bookings & Messages</span>
            </button>
            <button 
              className={`nav-item ${activeMenu === 'Reviews & Ratings' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Reviews & Ratings')}
            >
              <span className="nav-icon"><FiStar /></span>
              <span className="nav-text">Reviews & Ratings</span>
            </button>
            <button 
              className={`nav-item ${activeMenu === 'Profile Management' ? 'active' : ''}`}
              onClick={() => setActiveMenu('Profile Management')}
            >
              <span className="nav-icon"><FiSettings /></span>
              <span className="nav-text">Profile Management</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <div className="welcome-section">
            <h1 className="welcome-title">Welcome to Tenant Account</h1>
            <p className="welcome-subtitle">Manage your rental properties and requests from here</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Tenant;

