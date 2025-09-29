import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle 401 errors (unauthorized)
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API functions
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  verifyEmail: (token) => api.post('/auth/verify-email', { token }),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.post('/auth/reset-password', { token, password }),
  getProfile: () => api.get('/auth/me'),
  updateProfile: (profileData) => api.put('/auth/profile', profileData),
  changePassword: (passwords) => api.put('/auth/change-password', passwords),
  logout: () => api.post('/auth/logout'),
};

// Products API functions
export const productsAPI = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  getFeatured: (limit) => api.get('/products/featured', { params: { limit } }),
  getOnSale: (limit) => api.get('/products/sale', { params: { limit } }),
  search: (query, limit) => api.get('/products/search', { params: { q: query, limit } }),
  getCategories: () => api.get('/products/categories'),
  getByCategory: (slug, params) => api.get(`/products/category/${slug}`, { params }),
  create: (productData) => api.post('/products', productData),
  update: (id, productData) => api.put(`/products/${id}`, productData),
  delete: (id) => api.delete(`/products/${id}`),
};

// Cart API functions
export const cartAPI = {
  get: () => api.get('/cart'),
  addItem: (itemData) => api.post('/cart/add', itemData),
  updateItem: (productId, itemData) => api.put(`/cart/update/${productId}`, itemData),
  removeItem: (productId, variant) => api.delete(`/cart/remove/${productId}`, { data: { variant } }),
  clear: () => api.delete('/cart/clear'),
  applyDiscount: (code) => api.post('/cart/apply-discount', { code }),
  removeDiscount: () => api.delete('/cart/remove-discount'),
  mergeGuestCart: (sessionId) => api.post('/cart/merge', { sessionId }),
};

// Guest Cart API functions
export const guestCartAPI = {
  get: (sessionId) => api.get(`/cart/guest/${sessionId}`),
  addItem: (itemData) => api.post('/cart/guest/add', itemData),
  updateItem: (productId, itemData) => api.put(`/cart/guest/update/${productId}`, itemData),
  removeItem: (productId, variant) => api.delete(`/cart/guest/remove/${productId}`, { data: { variant } }),
  clear: (sessionId) => api.delete('/cart/guest/clear', { data: { sessionId } }),
  applyDiscount: (sessionId, code) => api.post('/cart/guest/apply-discount', { sessionId, code }),
  removeDiscount: (sessionId) => api.delete('/cart/guest/remove-discount', { data: { sessionId } }),
};

// Orders API functions
export const ordersAPI = {
  create: (orderData) => api.post('/orders', orderData),
  getAll: (params) => api.get('/orders', { params }),
  getById: (id) => api.get(`/orders/${id}`),
  cancel: (id) => api.put(`/orders/${id}/cancel`),
  updateStatus: (id, statusData) => api.put(`/orders/${id}/status`, statusData),
  getStats: () => api.get('/orders/admin/stats'),
  getAllAdmin: (params) => api.get('/orders/admin/all', { params }),
};

// Reviews API functions
export const reviewsAPI = {
  getByProduct: (productId, params) => api.get(`/reviews/product/${productId}`, { params }),
  create: (reviewData) => api.post('/reviews', reviewData),
  update: (id, reviewData) => api.put(`/reviews/${id}`, reviewData),
  delete: (id) => api.delete(`/reviews/${id}`),
  markHelpful: (id) => api.post(`/reviews/${id}/helpful`),
  report: (id, reportData) => api.post(`/reviews/${id}/report`, reportData),
  getUserReviews: (params) => api.get('/reviews/user', { params }),
  getAllAdmin: (params) => api.get('/reviews/admin/all', { params }),
  approve: (id, approvalData) => api.put(`/reviews/${id}/approve`, approvalData),
  getStats: () => api.get('/reviews/admin/stats'),
};

// Users API functions
export const usersAPI = {
  getProfile: () => api.get('/auth/me'),
  updateProfile: (profileData) => api.put('/auth/profile', profileData),
  getDashboard: () => api.get('/users/dashboard'),
  getWishlist: () => api.get('/users/wishlist'),
  getAllAdmin: (params) => api.get('/users/admin/all', { params }),
  getByIdAdmin: (id) => api.get(`/users/admin/${id}`),
  updateAdmin: (id, userData) => api.put(`/users/admin/${id}`, userData),
  deleteAdmin: (id) => api.delete(`/users/admin/${id}`),
  getStats: () => api.get('/users/admin/stats'),
  bulkOperation: (operationData) => api.post('/users/admin/bulk', operationData),
};

// File upload helper
export const uploadFile = async (file, onProgress) => {
  const formData = new FormData();
  formData.append('file', file);

  return api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (onProgress) {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgress(percentCompleted);
      }
    },
  });
};

// Error handler
export const handleAPIError = (error) => {
  if (error.response) {
    // Server responded with error status
    return error.response.data?.message || 'An error occurred';
  } else if (error.request) {
    // Request was made but no response received
    return 'Network error. Please check your connection.';
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred';
  }
};

export { api }; 