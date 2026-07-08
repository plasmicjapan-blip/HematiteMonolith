import axios from "axios";

let origin = (import.meta as any).env?.VITE_API_ORIGIN ?? '';
if (origin && origin.includes(':5050')) {
  origin = origin.replace(':5050', ':5050');
}

const devForce =
  typeof window !== 'undefined' && window.location.hostname === 'localhost';
console.log("ENV:", import.meta.env);

const baseURL = origin
  ? `${String(origin).replace(/\/$/, '')}/api`
  : devForce
  ? `${window.location.protocol}//${window.location.hostname}:5000/api`
  : '/api';

const api = axios.create({ baseURL });

api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem('token');
  console.log('Requesting', cfg.method, cfg.url, 'with token?', !!token);

  if (token) {
    cfg.headers = cfg.headers ?? {};
    cfg.headers.Authorization = `Bearer ${token}`;
  }

  return cfg;
});

export default api;