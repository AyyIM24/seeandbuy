import apiService from './apiService';

/**
 * Sends a registration request to the backend.
 * @param {object} userData - { name, email, password }
 */
export const registerUser = (userData) => {
  // This calls: POST http://localhost:8080/api/auth/register
  return apiService.post('/auth/register', userData);
};

/**
 * Sends a login request to the backend.
 * If successful, saves the token and user data to local storage.
 * @param {object} credentials - { email, password }
 */
export const loginUser = async (credentials) => {
  try {
    // This calls: POST http://localhost:8080/api/auth/login
    const response = await apiService.post('/auth/login', credentials);
    
    if (response.data && response.data.token) {
      // Save the token and user info
      localStorage.setItem('userToken', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    
    return response.data; // Return the user data to the component
  } catch (error) {
    throw error;
  }
};

/**
 * Logs the user out by clearing local storage.
 */
export const logoutUser = () => {
  localStorage.removeItem('userToken');
  localStorage.removeItem('user');
  // You might want to redirect here:
  // window.location.href = '/login';
};

/**
 * Gets the current user from local storage.
 */
export const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};