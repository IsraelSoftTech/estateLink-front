import React, { useState, useEffect, useCallback } from 'react';
import './Admin.css';
import { 
  FiHome, FiUsers, FiCheckCircle, FiBarChart2, FiBell, FiUser, FiMenu, FiSettings, FiFileText, 
  FiChevronLeft, FiChevronRight, FiDollarSign, FiMessageCircle, FiHelpCircle, FiEdit, 
  FiStar, FiShield, FiTrendingUp, FiCreditCard, FiMail, FiLock, FiDatabase, FiMapPin,
  FiPackage, FiActivity, FiAlertCircle, FiBook, FiImage, FiGlobe, FiKey, FiServer,
  FiTrash2, FiXCircle, FiCheckCircle as FiCheck, FiMoreVertical, FiX, FiPlus, FiPhone
} from 'react-icons/fi';
import logo from '../assets/logo.png';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { usersAPI, authAPI } from '../api';
import SuccessMessage from './SuccessMessage';
import AdminProp from './AdminProp';

const Admin = ({ user, onLogout }) => {
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [expandedMenus, setExpandedMenus] = useState({});

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const toggleSubmenu = (menuName) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuName]: !prev[menuName]
    }));
  };

  const menuItems = [
    { 
      name: 'Dashboard', 
      icon: <FiBarChart2 />, 
      active: activeMenu === 'Dashboard',
      onClick: () => setActiveMenu('Dashboard')
    },
    { 
      name: 'User Management', 
      icon: <FiUsers />, 
      active: activeMenu.startsWith('User Management'),
      hasSubmenu: true,
      submenu: [
        { name: 'Landlords', icon: <FiUser /> },
        { name: 'Tenants/Buyers', icon: <FiUsers /> },
        { name: 'Technicians', icon: <FiUser /> },
        { name: 'Council Officials', icon: <FiShield /> },
        { name: 'Create', icon: <FiPlus /> }
      ],
      onClick: () => toggleSubmenu('User Management')
    },
    { 
      name: 'Property Management', 
      icon: <FiHome />, 
      active: activeMenu === 'Property Management',
      onClick: () => setActiveMenu('Property Management')
    },
    { 
      name: 'Payment & Subscription', 
      icon: <FiDollarSign />, 
      active: activeMenu === 'Payment & Subscription',
      onClick: () => setActiveMenu('Payment & Subscription')
    },
    { 
      name: 'Verification & Compliance', 
      icon: <FiCheckCircle />, 
      active: activeMenu === 'Verification & Compliance',
      onClick: () => setActiveMenu('Verification & Compliance')
    },
    { 
      name: 'Messaging & Notifications', 
      icon: <FiMessageCircle />, 
      active: activeMenu === 'Messaging & Notifications',
      onClick: () => setActiveMenu('Messaging & Notifications')
    },
    { 
      name: 'Support & Tickets', 
      icon: <FiHelpCircle />, 
      active: activeMenu === 'Support & Tickets',
      onClick: () => setActiveMenu('Support & Tickets')
    },
    { 
      name: 'Content Management', 
      icon: <FiEdit />, 
      active: activeMenu === 'Content Management',
      onClick: () => setActiveMenu('Content Management')
    },
    { 
      name: 'Reviews & Ratings', 
      icon: <FiStar />, 
      active: activeMenu === 'Reviews & Ratings',
      onClick: () => setActiveMenu('Reviews & Ratings')
    },
    { 
      name: 'System Settings', 
      icon: <FiSettings />, 
      active: activeMenu === 'System Settings',
      onClick: () => setActiveMenu('System Settings')
    },
    { 
      name: 'Reports', 
      icon: <FiTrendingUp />, 
      active: activeMenu === 'Reports',
      onClick: () => setActiveMenu('Reports')
    },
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
              <div key={index} className="nav-item-wrapper">
                <button 
                  className={`nav-item ${item.active ? 'active' : ''}`}
                  onClick={item.onClick}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.name}</span>
                  {item.hasSubmenu && (
                    <span className={`submenu-arrow ${expandedMenus[item.name] ? 'expanded' : ''}`}>
                      <FiChevronRight />
                    </span>
                  )}
                </button>
                {item.hasSubmenu && expandedMenus[item.name] && (
                  <div className="submenu">
                    {item.submenu.map((subItem, subIndex) => (
                      <button
                        key={subIndex}
                        className="submenu-item"
                        onClick={() => {
                          setActiveMenu(`${item.name} - ${subItem.name}`);
                        }}
                      >
                        <span className="submenu-icon">{subItem.icon}</span>
                        <span className="submenu-text">{subItem.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {activeMenu.startsWith('User Management') ? (
            <UserManagementComponent 
              activeMenu={activeMenu}
            />
          ) : activeMenu === 'Property Management' ? (
            <AdminProp user={user} />
          ) : (
            <>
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
                  <ResponsiveContainer width="100%" height={250} minHeight={200} aspect={undefined}>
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
            </>
          )}
        </main>
      </div>
    </div>
  );
};

// User Management Component
const UserManagementComponent = ({ activeMenu }) => {
  const [currentUsers, setCurrentUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ show: false, user: null });
  const [editModal, setEditModal] = useState({ show: false, user: null });
  const [createModal, setCreateModal] = useState({ show: false });
  const [successMessage, setSuccessMessage] = useState({ show: false, message: '' });

  // Extract account type from activeMenu (e.g., "User Management - Landlords" -> "Landlords")
  const accountType = activeMenu.replace('User Management - ', '').trim();
  
  // Check if it's the Create menu
  const isCreateMenu = accountType === 'Create';

  // Valid account types mapping
  const validAccountTypes = ['Landlords', 'Tenants/Buyers', 'Technicians', 'Council Officials'];
  const isValidAccountType = validAccountTypes.includes(accountType);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('🔄 Fetching users for account type:', accountType);
      console.log('🌐 API Base URL:', process.env.REACT_APP_API_URL || 'http://localhost:5000');
      
      const response = await usersAPI.getAll(accountType);
      console.log('✅ Users API response:', response);
      
      if (response && response.success) {
        const users = response.data || [];
        console.log(`✅ Successfully loaded ${users.length} users`);
        setCurrentUsers(users);
      } else {
        const errorMsg = response?.message || response?.error || 'Failed to fetch users';
        console.error('❌ API returned error:', errorMsg);
        setError(errorMsg);
        setCurrentUsers([]);
      }
    } catch (err) {
      console.error('❌ Error fetching users:', err);
      console.error('❌ Error details:', {
        message: err.message,
        stack: err.stack,
        name: err.name
      });
      
      // Provide more helpful error messages
      let errorMessage = 'Failed to load users. Please try again.';
      if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
        errorMessage = 'Unable to connect to server. Please check if the backend is running and accessible.';
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
      setCurrentUsers([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch users when account type changes (skip for Create menu)
  useEffect(() => {
    if (accountType && !isCreateMenu && isValidAccountType) {
      console.log('🔄 Fetching users for account type:', accountType);
      fetchUsers();
    } else if (accountType && !isCreateMenu && !isValidAccountType) {
      console.warn('⚠️ Invalid account type:', accountType);
      setError(`Invalid account type: ${accountType}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountType, isCreateMenu, isValidAccountType]);

  const handleEdit = (user) => {
    setEditModal({ show: true, user });
  };

  const handleDelete = (user) => {
    setDeleteModal({ show: true, user });
  };

  const confirmDelete = async () => {
    if (!deleteModal.user) return;
    
    try {
      const response = await usersAPI.delete(deleteModal.user.id);
      if (response.success) {
        fetchUsers();
        setDeleteModal({ show: false, user: null });
        setSuccessMessage({ show: true, message: 'User deleted successfully' });
      } else {
        setSuccessMessage({ show: true, message: response.message || 'Failed to delete user' });
      }
    } catch (err) {
      console.error('Error deleting user:', err);
      setSuccessMessage({ show: true, message: 'Failed to delete user. Please try again.' });
    }
  };

  const cancelDelete = () => {
    setDeleteModal({ show: false, user: null });
  };

  const handleSuspend = async (userId, isActive) => {
    try {
      const response = await usersAPI.toggleStatus(userId, !isActive);
      if (response.success) {
        fetchUsers();
        setSuccessMessage({ show: true, message: `User ${!isActive ? 'activated' : 'suspended'} successfully` });
      } else {
        setSuccessMessage({ show: true, message: response.message || 'Failed to update user status' });
      }
    } catch (err) {
      console.error('Error updating user status:', err);
      setSuccessMessage({ show: true, message: 'Failed to update user status. Please try again.' });
    }
  };

  const handleSaveEdit = async (userData) => {
    try {
      const response = await usersAPI.update(editModal.user.id, userData);
      if (response.success) {
        fetchUsers();
        setEditModal({ show: false, user: null });
        setSuccessMessage({ show: true, message: 'User updated successfully' });
      } else {
        setSuccessMessage({ show: true, message: response.message || 'Failed to update user' });
      }
    } catch (err) {
      console.error('Error updating user:', err);
      setSuccessMessage({ show: true, message: 'Failed to update user. Please try again.' });
    }
  };

  const handleCreate = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      if (response.success) {
        setCreateModal({ show: false });
        setSuccessMessage({ show: true, message: 'Council account created successfully' });
      } else {
        setSuccessMessage({ show: true, message: response.message || 'Failed to create account' });
      }
    } catch (err) {
      console.error('Error creating user:', err);
      setSuccessMessage({ show: true, message: 'Failed to create account. Please try again.' });
    }
  };

  return (
    <div className="user-management">
      {isCreateMenu ? (
        <div className="create-user-section">
          <div className="user-management-header">
            <h2 className="section-title">Create Council Account</h2>
          </div>
          <div className="create-user-card">
            <button 
              className="create-user-button"
              onClick={() => setCreateModal({ show: true })}
            >
              <FiPlus className="create-icon" />
              <span>Create New Council Account</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="user-management-header">
            <h2 className="section-title">{accountType}</h2>
            <span className="user-count">({currentUsers.length} {currentUsers.length === 1 ? 'user' : 'users'})</span>
          </div>

          {/* Table */}
      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Phone Number</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="empty-state">
                  <div className="loading-spinner-small"></div>
                  <p>Loading users...</p>
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="6" className="empty-state">
                  <FiAlertCircle className="empty-icon" />
                  <p>{error}</p>
                  <button onClick={fetchUsers} className="retry-button">Retry</button>
                </td>
              </tr>
            ) : currentUsers.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-state">
                  <FiUsers className="empty-icon" />
                  <p>No {accountType.toLowerCase()} found</p>
                </td>
              </tr>
            ) : (
              currentUsers.map((user) => (
                <tr key={user.id}>
                  <td className="user-name">{user.fullName}</td>
                  <td className="user-username">{user.username}</td>
                  <td className="user-email">{user.email}</td>
                  <td className="user-phone">{user.phoneNumber}</td>
                  <td>
                    <span className={`status-badge ${user.isActive ? 'active' : 'suspended'}`}>
                      {user.isActive ? (
                        <>
                          <FiCheck className="status-icon" />
                          Active
                        </>
                      ) : (
                        <>
                          <FiXCircle className="status-icon" />
                          Suspended
                        </>
                      )}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn edit-btn"
                        onClick={() => handleEdit(user)}
                        title="Edit"
                      >
                        <FiEdit />
                      </button>
                      <button
                        className="action-btn suspend-btn"
                        onClick={() => handleSuspend(user.id, user.isActive)}
                        title={user.isActive ? 'Suspend' : 'Activate'}
                      >
                        {user.isActive ? <FiXCircle /> : <FiCheck />}
                      </button>
                      <button
                        className="action-btn delete-btn"
                        onClick={() => handleDelete(user)}
                        title="Delete"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal.show && (
        <DeleteModal
          user={deleteModal.user}
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}

      {/* Edit User Modal */}
      {editModal.show && (
        <EditModal
          user={editModal.user}
          onSave={handleSaveEdit}
          onCancel={() => setEditModal({ show: false, user: null })}
        />
      )}

      {/* Create User Modal */}
      {createModal.show && (
        <CreateModal
          onSave={handleCreate}
          onCancel={() => setCreateModal({ show: false })}
        />
      )}

      {/* Success Message */}
      {successMessage.show && (
        <SuccessMessage
          message={successMessage.message}
          onClose={() => setSuccessMessage({ show: false, message: '' })}
        />
      )}
    </div>
  );
};

// Delete Confirmation Modal Component
const DeleteModal = ({ user, onConfirm, onCancel }) => {
  if (!user) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-icon-wrapper delete-icon-wrapper">
            <FiTrash2 className="modal-icon" />
          </div>
          <h3 className="modal-title">Delete User</h3>
          <button className="modal-close" onClick={onCancel}>
            <FiX />
          </button>
        </div>
        
        <div className="modal-body">
          <p className="modal-message">
            Are you sure you want to delete <strong>{user.fullName}</strong> ({user.username})?
          </p>
          <p className="modal-warning">
            This action cannot be undone. All user data will be permanently deleted.
          </p>
        </div>
        
        <div className="modal-footer">
          <button className="modal-btn cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button className="modal-btn delete-btn-modal" onClick={onConfirm}>
            <FiTrash2 className="btn-icon" />
            Delete User
          </button>
        </div>
      </div>
    </div>
  );
};

// Edit User Modal Component
const EditModal = ({ user, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
    accountType: user?.accountType || 'tenant'
  });

  const accountTypes = [
    { value: 'tenant', label: 'Tenant' },
    { value: 'landlord', label: 'Landlord' },
    { value: 'technician', label: 'Technician' },
    { value: 'admin', label: 'Admin' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!user) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-icon-wrapper edit-icon-wrapper">
            <FiEdit className="modal-icon" />
          </div>
          <h3 className="modal-title">Edit User</h3>
          <button className="modal-close" onClick={onCancel}>
            <FiX />
          </button>
        </div>
        
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="modal-form-group">
            <label className="modal-label">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="modal-input"
              required
            />
          </div>

          <div className="modal-form-group">
            <label className="modal-label">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="modal-input"
              required
            />
          </div>

          <div className="modal-form-group">
            <label className="modal-label">Phone Number</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="modal-input"
              required
              pattern="[0-9]{9}"
              maxLength="9"
            />
          </div>

          <div className="modal-form-group">
            <label className="modal-label">Account Type</label>
            <select
              name="accountType"
              value={formData.accountType}
              onChange={handleChange}
              className="modal-select"
              required
            >
              {accountTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div className="modal-footer">
            <button type="button" className="modal-btn cancel-btn" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="modal-btn save-btn">
              <FiCheck className="btn-icon" />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Create User Modal Component
const CreateModal = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    phoneNumber: '',
    accountType: 'admin' // Council officials are admin type
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-icon-wrapper create-icon-wrapper">
            <FiPlus className="modal-icon" />
          </div>
          <h3 className="modal-title">Create Council Account</h3>
          <button className="modal-close" onClick={onCancel}>
            <FiX />
          </button>
        </div>
        
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="modal-form-group">
            <label className="modal-label">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="modal-input"
              required
            />
          </div>

          <div className="modal-form-group">
            <label className="modal-label">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="modal-input"
              required
            />
          </div>

          <div className="modal-form-group">
            <label className="modal-label">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="modal-input"
              required
            />
          </div>

          <div className="modal-form-group">
            <label className="modal-label">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="modal-input"
              required
              minLength="6"
            />
          </div>

          <div className="modal-form-group">
            <label className="modal-label">Phone Number</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="modal-input"
              required
              pattern="[0-9]{9}"
              maxLength="9"
              placeholder="9 digits"
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="modal-btn cancel-btn" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="modal-btn create-btn">
              <FiPlus className="btn-icon" />
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Admin;
