import api, { handleApiError } from './client.js';

export const signup = async (payload) => {
  try {
    const { data } = await api.post('/auth/signup', payload);
    return data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const login = async (payload) => {
  try {
    const { data } = await api.post('/auth/login', payload);
    return data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const getProfile = async () => {
  try {
    const { data } = await api.get('/profile/me');
    return data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const updateProfile = async (payload) => {
  try {
    const { data } = await api.put('/profile/me', payload);
    return data;
  } catch (error) {
    throw handleApiError(error);
  }
};
