
// API configuration - update this URL when you deploy your backend
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-backend-url.com/api' 
  : 'http://localhost:5000/api';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface LoginCredentials {
  username: string;
  password: string;
}

// Contact API
export const contactAPI = {
  submit: async (data: ContactFormData) => {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }
};

// Admin API
export const adminAPI = {
  login: async (credentials: LoginCredentials) => {
    const response = await fetch(`${API_BASE_URL}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return response.json();
  },

  getMessages: async () => {
    const token = localStorage.getItem('adminToken');
    const response = await fetch(`${API_BASE_URL}/contact`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return response.json();
  },

  getProjects: async () => {
    const response = await fetch(`${API_BASE_URL}/projects`);
    return response.json();
  }
};

// Helper function to check if user is authenticated
export const isAuthenticated = () => {
  return localStorage.getItem('adminToken') !== null;
};
