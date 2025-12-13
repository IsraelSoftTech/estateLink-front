// API Configuration and Base URL
// Automatically detect production vs development
// 
// IMPORTANT FOR PRODUCTION:
// Set REACT_APP_API_URL environment variable in your production build
// Example: REACT_APP_API_URL=https://api.yourdomain.com
// Or if backend is on same domain: REACT_APP_API_URL=https://yourdomain.com
const getApiBaseUrl = () => {
  // If environment variable is set, use it (highest priority)
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  
  // In production, try to detect the backend URL
  if (process.env.NODE_ENV === 'production') {
    const origin = window.location.origin;
    // If we're on localhost in production (unlikely), use localhost:5000
    if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
      return 'http://localhost:5000';
    }
    // For production, try to use the same origin (if backend is on same domain)
    // NOTE: This assumes backend is on the same domain. If not, set REACT_APP_API_URL
    return origin;
  }
  
  // Development fallback
  return 'http://localhost:5000';
};

const API_BASE_URL = getApiBaseUrl();

// Log API base URL for debugging
console.log('🔗 API Base URL:', API_BASE_URL);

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
      console.log('🌐 API Request:', { url, method: config.method || 'GET', config });
      const response = await fetch(url, config);
      
      // Try to parse response as JSON
      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const text = await response.text();
        console.error('❌ Non-JSON response:', text);
        throw new Error(`Server returned non-JSON response: ${text.substring(0, 100)}`);
      }
      
      // Handle HTTP errors
      if (!response.ok) {
        console.error('❌ API Error Response:', {
          status: response.status,
          statusText: response.statusText,
          data
        });
        throw new Error(data.message || data.error || `HTTP error! status: ${response.status}`);
      }

      console.log('✅ API Response:', data);
      return data;
    } catch (error) {
      console.error('❌ API Request Error:', error);
      console.error('❌ Request URL:', url);
      console.error('❌ Request Config:', config);
      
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

// Properties API endpoints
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
  
  // Get properties by landlord
  getByLandlord: (landlordId) => api.get('/api/properties', { landlordId }),
  
  // Forward property to council
  forwardToCouncil: (id) => api.patch(`/api/properties/${id}/forward-to-council`),
  
  // Update payment status
  updatePayment: (id, paymentData) => api.patch(`/api/properties/${id}/payment`, paymentData),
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
