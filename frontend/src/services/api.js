import axios from 'axios';

// Set the base URL for all requests
const api = axios.create({
  baseURL: 'http://localhost:5000/api',  // Ensure this matches your backend's URL
});

export default api;
