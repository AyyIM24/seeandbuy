import axios from 'axios';

// 1. Create a new Axios instance with a base URL
const apiService = axios.create({
  baseURL: 'http://localhost:8080/api', // Your Spring Boot backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Add an interceptor to automatically attach the JWT token
// This runs BEFORE every request
apiService.interceptors.request.use(
  (config) => {
    // Get the token from local storage
    const token = localStorage.getItem('userToken');
    
    // If the token exists, add it to the Authorization header
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    
    return config; // Continue with the request
  },
  (error) => {
    return Promise.reject(error);
  }
);

// (Optional) You can also add a response interceptor here
// to automatically handle 401/403 errors (e.g., auto-logout)

export default apiService;