import axios from 'axios';

// Set the base URL for your  API (this can be your backend URL or external API)
const api = axios.create({
  baseURL: process.env.API_URL || 'http://localhost:5000/api', // Default to localhost if no env variable is set
});

// You can also add an Authorization token to the request if required
api.interceptors.request.use(
  (config) => {
    const token = process.env.JWT_SECRET || ''; // Use JWT or any token you want to add
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
