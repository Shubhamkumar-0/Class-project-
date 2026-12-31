import axios from 'axios';

const client = axios.create({ timeout: 60000 });

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && !config.url.endsWith('/login') && !config.url.endsWith('/register')) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(undefined, async (error) => {
  const { config, response, code } = error;
  const transient = code === 'ERR_NETWORK' || [502, 503, 504].includes(response?.status)
    || (response?.status === 500 && !response.data);
  // Only retry reads. Replaying a submission could create duplicate records.
  if (config?.method !== 'get' || !transient || config.retried) throw error;
  await new Promise(resolve => setTimeout(resolve, 2000));
  const token = localStorage.getItem('token');
  if (config.headers.Authorization !== (token ? `Bearer ${token}` : undefined)) throw error;
  return client.request({ ...config, retried: true });
});

export default client;
