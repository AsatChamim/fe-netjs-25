import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';

interface CallAPIConfig {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  data?: any;
  token?: boolean;
  serverToken?: string;
}

interface CallAPIResponse<T = any> {
  error: boolean;
  message: string;
  data?: T;
}

const callAPI = async <T = any>({
  url,
  method = 'GET',
  data,
  token = false,
  serverToken,
}: CallAPIConfig): Promise<CallAPIResponse<T>> => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  // Jika menggunakan FormData, hapus Content-Type untuk browser set otomatis
  if (data instanceof FormData) {
    delete headers['Content-Type'];
  }

  // Tambahkan token ke header jika diperlukan
  if (token) {
    if (typeof window !== 'undefined') {
      const localToken = localStorage.getItem('token');
      if (localToken) {
        headers['Authorization'] = `Bearer ${localToken}`;
      }
    }
  }

  // Jika ada serverToken (untuk server-side), gunakan itu
  if (serverToken) {
    headers['Authorization'] = `Bearer ${serverToken}`;
  }

  const config: AxiosRequestConfig = {
    url,
    method,
    headers,
    data,
    withCredentials: true,
  };

  try {
    const response: AxiosResponse<T> = await axios.request<T>(config);
    
    return {
      error: false,
      message: 'success',
      data: response.data,
    };
  } catch (error: any) {
    // Handle error response
    if (error.response) {
      // Server responded with error status
      const message =
        error.response.data?.message ||
        error.response.data?.error ||
        error.message ||
        'Terjadi kesalahan pada server';
      
      return {
        error: true,
        message,
        data: error.response.data,
      };
    } else if (error.request) {
      // Request was made but no response received
      return {
        error: true,
        message: 'Tidak ada respon dari server. Pastikan server berjalan.',
      };
    } else {
      // Something else happened
      return {
        error: true,
        message: error.message || 'Terjadi kesalahan',
      };
    }
  }
};

export default callAPI;
