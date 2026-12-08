import { apiRequest } from './apiClient';

export const authService = {
  login(email, password) {
    return apiRequest('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  register(name, email, password) {
    return apiRequest('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  },

  logout(token) {
    return apiRequest('/api/auth/logout', {
      method: 'POST',
      token,
    });
  },
};
