import axios from 'axios';
import store from '../store/store'; 
import { logout } from '../components/auth/authSlice'; 

const api = axios.create({
  baseURL: 'http://127.0.0.1:5000/api', 
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('access_token'); // Utiliser access_token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// Intercepteur pour gérer les erreurs
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      // Gestion spécifique des erreurs 401
      if (error.response.status === 401) {
        store.dispatch(logout());
        window.location.href = '/login';
      }
      
      // Journalisation des erreurs
      console.error('API Error:', {
        status: error.response.status,
        data: error.response.data,
        headers: error.response.headers,
        config: error.config
      });
    }
    
    return Promise.reject(error);
  }
);

export default api;