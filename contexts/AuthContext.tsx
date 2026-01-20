'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authAPI } from '@/lib/api';

interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('user');
      const storedToken = localStorage.getItem('token');

      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (error) {
          console.error('Error parsing user data:', error);
          localStorage.removeItem('user');
          localStorage.removeItem('token');
        }
      }

      // Explicitly restore token to axios instance
      if (storedToken) {
        authAPI.setToken(storedToken);
      }

      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await authAPI.login(email, password);

      const user = response.user ?? response.data?.user;
      const token = response.token ?? response.data?.token;

      if (!user || !token) {
        throw new Error('Login gagal: token atau user tidak ditemukan');
      }

      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', token);

      authAPI.setToken(token);
      setUser(user);

    } catch (error: any) {
      console.error('Login error:', error);
      // Handle different error formats
      let errorMessage = 'Login gagal';
      if (error.response?.data) {
        if (typeof error.response.data === 'string') {
          errorMessage = error.response.data;
        } else if (error.response.data.message) {
          errorMessage = error.response.data.message;
        } else if (error.response.data.error) {
          errorMessage = error.response.data.error;
        } else if (error.response.data.errors) {
          const errors = error.response.data.errors;
          errorMessage = Object.values(errors).flat().join(', ');
        }
      } else if (error.message) {
        errorMessage = error.message;
      } else if (error.request) {
        errorMessage = 'Tidak ada respon dari server. Pastikan server Laravel berjalan di port 8000.';
      }
      throw new Error(errorMessage);
    }
  };

const logout = async () => {
  try {
    await authAPI.logout();
  } catch (e) {
    console.warn('Logout error ignored:', e);
  } finally {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    authAPI.clearToken();
    setUser(null);
  }
};


  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
