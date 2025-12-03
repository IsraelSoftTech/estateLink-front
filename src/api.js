// API Configuration and Base URL
// Use environment variable in production, fallback to localhost for development
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// API class for handling all API calls
class ApiClient {
  constructor(baseURL = API_BASE_URL) {
    this.baseURL = baseURL;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
    };
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    const config = {
      headers: { ...this.defaultHeaders, ...options.headers },
      ...options,
      credentials: 'include', // Include credentials for CORS
    };

    try {
      const response = await fetch(url, config);
      
      // Handle HTTP errors
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API Request Error:', error);
      console.error('Request URL:', url);
      console.error('Request Config:', config);
      
      // Provide more helpful error messages
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        throw new Error('Unable to connect to server. Please check if the backend is running and accessible.');
      }
      
      throw error;
    }
  }

  // GET request
  async get(endpoint, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    
    return this.request(url, {
      method: 'GET',
    });
  }

  // POST request
  async post(endpoint, data = {}) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // PUT request
  async put(endpoint, data = {}) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // DELETE request
  async delete(endpoint) {
    return this.request(endpoint, {
      method: 'DELETE',
    });
  }

  // PATCH request
  async patch(endpoint, data = {}) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }
}

// Create API client instance
const api = new ApiClient();

// Authentication API endpoints
export const authAPI = {
  // Login user
  login: (credentials) => api.post('/api/auth/login', credentials),
  
  // Register new user
  register: (userData) => api.post('/api/auth/register', userData),
  
  // Get user profile
  getProfile: (userId) => api.get('/api/auth/profile', { userId }),
  
  // Update user profile (if needed later)
  updateProfile: (userId, userData) => api.put(`/api/auth/profile/${userId}`, userData),
};

// Properties API endpoints (for future use)
export const propertiesAPI = {
  // Get all properties
  getAll: (params = {}) => api.get('/api/properties', params),
  
  // Get property by ID
  getById: (id) => api.get(`/api/properties/${id}`),
  
  // Create new property
  create: (propertyData) => api.post('/api/properties', propertyData),
  
  // Update property
  update: (id, propertyData) => api.put(`/api/properties/${id}`, propertyData),
  
  // Delete property
  delete: (id) => api.delete(`/api/properties/${id}`),
  
  // Get properties by user
  getByUser: (userId) => api.get(`/api/properties/user/${userId}`),
};

// Users API endpoints (for admin use)
export const usersAPI = {
  // Get all users by account type (admin only)
  getAll: (accountType) => api.get('/api/users', { accountType }),
  
  // Get user by ID
  getById: (id) => api.get(`/api/users/${id}`),
  
  // Update user (admin only)
  update: (id, userData) => api.put(`/api/users/${id}`, userData),
  
  // Delete user (admin only)
  delete: (id) => api.delete(`/api/users/${id}`),
  
  // Toggle user status (activate/deactivate)
  toggleStatus: (id, isActive) => api.patch(`/api/users/${id}/status`, { isActive }),
};

// Health check API
export const healthAPI = {
  // Check server health
  check: () => api.get('/api/health'),
  
  // Check database health
  checkDatabase: () => api.get('/api/health/database'),
};

// Utility functions for API handling
export const apiUtils = {
  // Handle API errors consistently
  handleError: (error) => {
    if (error.message.includes('Failed to fetch')) {
      return 'Network error. Please check your internet connection.';
    }
    if (error.message.includes('HTTP error! status 401')) {
      return 'Authentication failed. Please check your credentials.';
    }
    if (error.message.includes('HTTP error! status 400')) {
      return 'Invalid request. Please check your input.';
    }
    if (error.message.includes('HTTP error! status 404')) {
      return 'Resource not found.';
    }
    if (error.message.includes('HTTP error! status 500')) {
      return 'Server error. Please try again later.';
    }
    return error.message || 'An unexpected error occurred.';
  },

  // Check if backend is available
  isBackendAvailable: async () => {
    try {
      await healthAPI.check();
      return true;
    } catch (error) {
      console.error('Backend not available:', error);
      return false;
    }
  },

  // Get current API base URL
  getBaseUrl: () => API_BASE_URL,
};

// Export default API client and specific API modules
export default api;

// Export configuration for easy access
export { API_BASE_URL };
