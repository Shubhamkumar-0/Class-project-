export const BASE_URL = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '') ||
  (import.meta.env.DEV ? '' : 'https://class-project-rbe0.onrender.com');
