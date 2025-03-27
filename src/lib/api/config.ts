
// API Configuration
const isDev = import.meta.env.DEV;

export const API_CONFIG = {
  baseUrl: isDev ? 'http://localhost:3000/api' : 'https://api.example.com',
  timeout: 15000, // 15 seconds
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  }
};

export const setAuthToken = (token: string | null) => {
  if (token) {
    API_CONFIG.headers['Authorization'] = `Bearer ${token}`;
  } else {
    delete API_CONFIG.headers['Authorization'];
  }
};
