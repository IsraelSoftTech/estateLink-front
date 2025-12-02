import React, { useState, useEffect } from 'react';
import './Admin.css';
import { FiHome, FiUsers, FiCheckCircle, FiBarChart2, FiBell, FiUser, FiMenu, FiSettings, FiFileText, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import logo from '../assets/logo.png';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Admin = ({ user, onLogout }) => {
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const menuItems = [
    { name: 'Dashboard', icon: <FiBarChart2 />, active: true },
    { name: 'Properties', icon: <FiHome />, active: false },
    { name: 'Verification', icon: <FiCheckCircle />, active: false },
    { name: 'Users', icon: <FiUsers />, active: false },
    { name: 'User Logs', icon: <FiFileText />, active: false },
    { name: 'Settings', icon: <FiSettings />, active: false },
  ];

  const statsCards = [
    { title: 'Total Properties', count: '1,234', icon: <FiHome />, color: '#4A90E2' },
    { title: 'Total Users', count: '8,567', icon: <FiUsers />, color: '#7B68EE' },
    { title: 'Verified Properties', count: '987', icon: <FiCheckCircle />, color: '#50C878' },
    { title: 'Unverified Properties', count: '247', icon: <FiHome />, color: '#FFB347' },
  ];

  const lineChartData = [
    { month: 'Jan', properties: 45, users: 120, revenue: 2400 },
    { month: 'Feb', properties: 52, users: 145, revenue: 2900 },
    { month: 'Mar', properties: 48, users: 132, revenue: 2640 },
    { month: 'Apr', properties: 65, users: 178, revenue: 3560 },
    { month: 'May', properties: 58, users: 165, revenue: 3300 },
    { month: 'Jun', properties: 72, users: 198, revenue: 3960 },
    { month: 'Jul', properties: 68, users: 185, revenue: 3700 },
    { month: 'Aug', properties: 75, users: 210, revenue: 4200 },
    { month: 'Sep', properties: 82, users: 225, revenue: 4500 },
    { month: 'Oct', properties: 78, users: 215, revenue: 4300 },
    { month: 'Nov', properties: 85, users: 235, revenue: 4700 },
    { month: 'Dec', properties: 90, users: 250, revenue: 5000 },
  ];

  // Calendar functions
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const days = getDaysInMonth(currentDate);
  const today = new Date();
  const isToday = (day) => {
    return day === today.getDate() && 
           currentDate.getMonth() === today.getMonth() && 
           currentDate.getFullYear() === today.getFullYear();
  };

  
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
    <div className="admin-dashboard">
      {/* Header */}
      <header className="admin-header">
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
          <button className="icon-button">
            <FiBell className="bell-icon" />
            <span className="notification-badge">3</span>
          </button>
          <div className="profile-dropdown">
            <button className="icon-button" title={`${user?.username || 'User'} - Click to logout`}>
              <FiUser className="profile-icon" />
            </button>
            <div className="dropdown-menu">
              <div className="user-info">
                <span className="user-name">{user?.username || 'Admin'}</span>
                <span className="user-role">{user?.role === 'admin' ? 'Administrator' : 'User'}</span>
              </div>
              <button className="logout-button" onClick={onLogout}>
                <FiUser className="logout-icon" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="admin-content">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          <nav className="sidebar-nav">
            {menuItems.map((item, index) => (
              <button 
                key={index} 
                className={`nav-item ${item.active ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.name}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {/* Stats Cards */}
          <div className="stats-grid">
            {statsCards.map((card, index) => (
              <div key={index} className="stat-card" style={{ '--card-color': card.color }}>
                <div className="stat-icon">{card.icon}</div>
                <div className="stat-info">
                  <h3 className="stat-count">{card.count}</h3>
                  <p className="stat-title">{card.title}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Chart and Calendar Section */}
          <div className="dashboard-content-grid">
            {/* Line Chart Section */}
            <div className="graph-section">
              <div className="graph-header">
                <h2 className="section-title">Performance Overview</h2>
                <select className="time-filter">
                  <option>Last 12 months</option>
                  <option>Last 6 months</option>
                  <option>Last 3 months</option>
                </select>
              </div>
              <div className="chart-container">
                <div className="chart-scroll-wrapper">
                  <ResponsiveContainer width="100%" height={400} minHeight={300} aspect={undefined}>
                    <LineChart data={lineChartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <defs>
                        <linearGradient id="colorProperties" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#FF6B6B" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0.1}/>
                        </linearGradient>
                        <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4ECDC4" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#4ECDC4" stopOpacity={0.1}/>
                        </linearGradient>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#45B7D1" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#45B7D1" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis 
                        dataKey="month" 
                        stroke="#7F8C8D"
                        tick={{ fill: '#7F8C8D', fontSize: 12 }}
                      />
                      <YAxis 
                        stroke="#7F8C8D"
                        tick={{ fill: '#7F8C8D', fontSize: 12 }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                          border: '1px solid #e0e0e0',
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                      />
                      <Legend 
                        wrapperStyle={{
                          fontSize: '14px',
                          fontFamily: 'Poppins, sans-serif'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="properties" 
                        stroke="#FF6B6B" 
                        strokeWidth={1}
                        dot={false}
                        name="Properties"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="users" 
                        stroke="#4ECDC4" 
                        strokeWidth={1}
                        dot={false}
                        name="Users"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="revenue" 
                        stroke="#45B7D1" 
                        strokeWidth={1}
                        dot={false}
                        name="Revenue"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Calendar Section */}
            <div className="calendar-section">
              <div className="calendar-header">
                <h2 className="section-title">Calendar</h2>
                <button className="today-button" onClick={goToToday}>Today</button>
              </div>
              <div className="calendar-container">
                <div className="calendar-nav">
                  <button className="nav-button" onClick={goToPreviousMonth}>
                    <FiChevronLeft />
                  </button>
                  <h3 className="calendar-month-year">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </h3>
                  <button className="nav-button" onClick={goToNextMonth}>
                    <FiChevronRight />
                  </button>
                </div>
                <div className="calendar-grid">
                  {dayNames.map((day) => (
                    <div key={day} className="calendar-day-header">
                      {day}
                    </div>
                  ))}
                  {days.map((day, index) => (
                    <div
                      key={index}
                      className={`calendar-day ${day === null ? 'empty' : ''} ${isToday(day) ? 'today' : ''}`}
                    >
                      {day}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

                  </main>
      </div>
    </div>
  );
};

export default Admin;
