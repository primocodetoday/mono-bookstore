import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_APP_API || 'http://localhost:3000/api/v1',
});
