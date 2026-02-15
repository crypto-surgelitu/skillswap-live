import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = \Bearer \\;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/api/auth/login', { email, password }),
  
  register: (data: any) =>
    api.post('/api/auth/register', data),
  
  refreshToken: (refreshToken: string) =>
    api.post('/api/auth/refresh', { refreshToken }),
};

// User APIs
export const userAPI = {
  getCurrentUser: () => api.get('/api/users/me'),
  
  updateProfile: (data: any) => api.put('/api/users/me', data),
  
  getAvailableExperts: () => api.get('/api/users/experts/available'),
};

// Tenant APIs
export const tenantAPI = {
  createTenant: (data: any) => api.post('/api/tenants', data),
  
  getCurrentTenant: () => api.get('/api/tenants/me'),
  
  getUsageStats: () => api.get('/api/tenants/me/usage'),
};

// Payment APIs
export const paymentAPI = {
  getPlans: () => api.get('/api/payments/plans'),
  
  createSubscription: (data: any) => api.post('/api/payments/subscriptions', data),
  
  getSubscription: () => api.get('/api/payments/subscriptions/me'),
  
  cancelSubscription: (reason: string) =>
    api.delete('/api/payments/subscriptions/me', { data: { reason } }),
};

// Session APIs
export const sessionAPI = {
  getSessions: () => api.get('/api/sessions'),
  
  createSession: (data: any) => api.post('/api/sessions', data),
  
  getSessionById: (id: string) => api.get(\/api/sessions/\\),
};

// Notification APIs
export const notificationAPI = {
  getNotifications: (params?: any) => api.get('/api/notifications/me', { params }),
  
  markAsRead: (id: string) => api.put(\/api/notifications/\/read\),
  
  markAllAsRead: () => api.put('/api/notifications/mark-all-read'),
};
