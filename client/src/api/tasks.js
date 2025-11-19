import api, { handleApiError } from './client.js';

export const fetchTasks = async (params = {}) => {
  try {
    const { data } = await api.get('/tasks', { params });
    return data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const createTask = async (payload) => {
  try {
    const { data } = await api.post('/tasks', payload);
    return data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const updateTask = async (id, payload) => {
  try {
    const { data } = await api.put(`/tasks/${id}`, payload);
    return data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const deleteTask = async (id) => {
  try {
    const { data } = await api.delete(`/tasks/${id}`);
    return data;
  } catch (error) {
    throw handleApiError(error);
  }
};
