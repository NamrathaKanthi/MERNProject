import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'http://localhost:3000/api/',
  withCredentials: true,
});

apiClient.interceptors.response.use(
  response => response,
  async error => {
    if(error.response && error.response.status === 403) {
        const refresh = await apiClient.get('/auth/refresh');

        apiClient.defaults.headers.common['Authorization'] = `Bearer ${refresh.data.accessToken}`;

        error.config.headers['Authorization'] = `Bearer ${refresh.data.accessToken}`;

        return apiClient.request(error.config);
    }

    return Promise.reject(error);
  });