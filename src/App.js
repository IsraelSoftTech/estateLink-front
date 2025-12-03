import React, { useState, useEffect } from 'react';
import './App.css';
import Admin from './components/Admin';
import Landlord from './components/Landlord';
import Tenant from './components/Tenant';
import Technician from './components/Technician';
import Council from './components/Council';
import Login from './components/Login';
import Signup from './components/Signup';
import { runAllTests } from './utils/connectionTest';

function App() {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('login'); // 'login' or 'signup'

  useEffect(() => {
    // Test backend connection on startup
    runAllTests();
    
    // Check if user is already authenticated (from localStorage)
    const storedUser = localStorage.getItem('estateLinkUser');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      setIsAuthenticated(true);
    }

    // Simulate initial loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('estateLinkUser', JSON.stringify(userData));
  };

  const handleSignup = (userData) => {
    // After successful signup, redirect to login
    setCurrentView('login');
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('estateLinkUser');
    setCurrentView('login');
  };

  const switchToSignup = () => {
    setCurrentView('signup');
  };

  const switchToLogin = () => {
    setCurrentView('login');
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

  if (!isAuthenticated) {
    if (currentView === 'login') {
      return (
        <Login 
          onLogin={handleLogin}
          onSwitchToSignup={switchToSignup}
        />
      );
    } else {
      return (
        <Signup 
          onSignup={handleSignup}
          onSwitchToLogin={switchToLogin}
        />
      );
    }
  }

  // Route based on account type
  const renderDashboard = () => {
    // Only default_admin can access Admin dashboard
    if (user?.username === 'default_admin' && user?.accountType === 'admin') {
      return <Admin user={user} onLogout={handleLogout} />;
    }
    
    // Council officials (admin accountType but not default_admin) go to Council dashboard
    if (user?.accountType === 'admin' && user?.username !== 'default_admin') {
      return <Council user={user} onLogout={handleLogout} />;
    }
    
    // Route other users based on accountType
    switch (user?.accountType) {
      case 'landlord':
        return <Landlord user={user} onLogout={handleLogout} />;
      case 'tenant':
        return <Tenant user={user} onLogout={handleLogout} />;
      case 'technician':
        return <Technician user={user} onLogout={handleLogout} />;
      default:
        // If not admin or unknown type, show appropriate dashboard or redirect
        return <Tenant user={user} onLogout={handleLogout} />;
    }
  };

  return (
    <div className="App">
      {renderDashboard()}
    </div>
  );
}

export default App;
