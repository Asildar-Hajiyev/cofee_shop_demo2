import axios from 'axios';

const axiosClient = axios.create({
  baseURL: '/data',
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosClient;
