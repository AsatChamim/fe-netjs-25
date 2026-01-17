'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function Home() {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Dashboard</h1>
        
        <div className="flex flex-col space-y-4 max-w-md">
          <Link href="/product-category">
            <button className="w-full bg-white hover:bg-gray-50 border-2 border-gray-300 text-gray-900 font-medium py-3 px-6 rounded-lg shadow-sm hover:shadow-md transition-all text-left">
              Product Category
            </button>
          </Link>

          <Link href="/product">
            <button className="w-full bg-white hover:bg-gray-50 border-2 border-gray-300 text-gray-900 font-medium py-3 px-6 rounded-lg shadow-sm hover:shadow-md transition-all text-left">
              Product
            </button>
          </Link>

          <Link href="/product-variant">
            <button className="w-full bg-white hover:bg-gray-50 border-2 border-gray-300 text-gray-900 font-medium py-3 px-6 rounded-lg shadow-sm hover:shadow-md transition-all text-left">
              Product Variant
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
