import axios from 'axios';

// Base URL untuk Laravel API - sesuaikan dengan URL Laravel Anda
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

// Buat instance axios dengan konfigurasi default
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // Penting untuk Sanctum
});

// Interceptor untuk menambahkan token jika ada
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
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
    if (error.response?.status === 401) {
      // Unauthorized - clear token dan redirect ke login
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await api.post('/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },
  logout: async () => {
    try {
      await api.post('/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },
  register: async (name: string, email: string, password: string) => {
    const response = await api.post('/register', { name, email, password });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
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
