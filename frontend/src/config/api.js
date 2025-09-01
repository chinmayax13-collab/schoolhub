// API configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  SCHOOLS: `${API_BASE_URL}/schools`,
  SCHOOL_IMAGES: `${API_BASE_URL}/schoolImages`,
  HEALTH: `${API_BASE_URL}/health`
};

export default API_BASE_URL;
