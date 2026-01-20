import axios from 'axios';

// Base URL untuk Laravel API - sesuaikan dengan URL Laravel Anda
const API_BASE_URL = process.env.NEXT_PUBLIC_API || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

// Buat instance axios dengan konfigurasi default
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // Penting untuk Sanctum
});

// Helper untuk set/clear token global
const setToken = (token: string) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }
};

const clearToken = () => {
  delete api.defaults.headers.common['Authorization'];
};

// Interceptor untuk menambahkan token jika ada (backup logic)
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor untuk handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized globally
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        clearToken();
        // Opsional: Redirect ke login hanya jika bukan di halaman login
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

// Auth API wrapper to export standard methods + helpers
export const authAPI = {
  // Expose helpers
  setToken,
  clearToken,

  login: async (email: string, password: string) => {
    // CSRF Cookie (Sanctum) - optional but recommended for SPA
    // await api.get('/sanctum/csrf-cookie').catch(() => {}); 

    const response = await api.post('/login', { email, password });
    return response.data;
  },

  logout: async () => {
    try {
      await api.post('/logout');
    } catch (error) {
      // Ignore error status on logout (idempotent)
      console.warn('Logout server request failed, continuing client cleanup.', error);
    }
  },

  register: async (name: string, email: string, password: string) => {
    const response = await api.post('/register', { name, email, password });
    return response.data;
  },

  getUser: async () => {
    const response = await api.get('/user');
    return response.data;
  },
};

// Product Category API
export const productCategoryAPI = {
  getAll: async () => {
    const response = await api.get('/product_categorie');
    return response.data;
  },
  getById: async (id: number) => {
    const response = await api.get(`/product_categorie/${id}`);
    return response.data;
  },
  create: async (data: { name: string; description?: string }) => {
    const response = await api.post('/product_categorie', data);
    return response.data;
  },
  update: async (id: number, data: { name: string; description?: string }) => {
    const response = await api.put(`/product_categorie/${id}`, data);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await api.delete(`/product_categorie/${id}`);
    return response.data;
  },
};

// Product API
export const productAPI = {
  getAll: async () => {
    const response = await api.get('/products');
    return response.data;
  },
  getById: async (id: number) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },
  create: async (data: { name: string; description: string; product_category_id: number }) => {
    const response = await api.post('/products', data);
    return response.data;
  },
  update: async (id: number, data: { name: string; description: string; product_category_id: number }) => {
    const response = await api.put(`/products/${id}`, data);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};

// Product Variant API
export const productVariantAPI = {
  getAll: async () => {
    const response = await api.get('/ProductVarian');
    return response.data;
  },
  getById: async (id: number) => {
    const response = await api.get(`/ProductVarian/${id}`);
    return response.data;
  },
  create: async (data: { product_id: number; name: string; description?: string; price: number; stock: number }) => {
    const response = await api.post('/ProductVarian', data);
    return response.data;
  },
  update: async (id: number, data: { product_id: number; name: string; description?: string; price: number; stock: number }) => {
    const response = await api.put(`/ProductVarian/${id}`, data);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await api.delete(`/ProductVarian/${id}`);
    return response.data;
  },
};

export default api;
