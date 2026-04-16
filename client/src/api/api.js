import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3000';

const api = axios.create({ baseURL: `${SERVER_URL}/api` });

api.interceptors.request.use(config => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  res => res.data,
  err => Promise.reject(err.response?.data?.error || 'Errore di rete')
);

export default api;
