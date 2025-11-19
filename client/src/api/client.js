import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const handleApiError = (error) => {
  if (error.response) {
    if (error.response.status === 401) {
      localStorage.removeItem('token');
    }
    const message = error.response.data?.message || 'Something went wrong';
    const errors = error.response.data?.errors || [];
    throw { message, errors };
  }
  throw { message: 'Network error. Please try again.' };
};

export default api;
