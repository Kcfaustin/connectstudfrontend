// src/axios.js
import axios from 'axios';
import { getToken, removeToken } from './auth';

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  console.log('Requête envoyée:', {
    url: config.url,
    method: config.method,
    token: token || 'aucun token',
  });
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    console.log('Réponse reçue:', {
      url: response.config.url,
      status: response.status,
      data: response.data,
    });
    return response;
  },
  (error) => {
    console.error('Erreur interceptée:', {
      url: error.config?.url,
      status: error.response?.status,
      data: error.response?.data,
    });
    if (error.response?.status === 401) {
      console.log('Token invalide, suppression et redirection dans 2s');
      removeToken();
      // Ne pas rediriger si on est déjà sur la page d'accueil
      const currentPath = window.location.pathname;
      if (currentPath !== '/') {
        setTimeout(() => {
          window.location.href = '/';
        }, 2000);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
