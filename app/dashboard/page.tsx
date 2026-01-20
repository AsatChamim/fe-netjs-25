'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { Card, CardContent, Typography, Button } from '@mui/material';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
        <div className="flex h-screen items-center justify-center">
            <div className="text-xl">Loading...</div>
        </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <Typography variant="h4" className="mb-6 font-bold text-gray-800">
        Dashboard
      </Typography>
      
      <div className="mb-8 rounded-lg bg-indigo-50 p-6 shadow-sm">
        <Typography variant="h5" className="text-indigo-800">
          Welcome back, {user.name}!
        </Typography>
        <Typography variant="body1" className="text-gray-600 mt-2">
          Manage your products and account settings from here.
        </Typography>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Card className="h-full hover:shadow-lg transition-shadow">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Products
              </Typography>
              <Typography variant="body2" color="text.secondary" className="mb-4">
                View and manage your product inventory.
              </Typography>
              <Button 
                component={Link} 
                href="/product" 
                variant="contained" 
                color="primary" 
                fullWidth
              >
                Go to Products
              </Button>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="h-full hover:shadow-lg transition-shadow">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Product Categories
              </Typography>
              <Typography variant="body2" color="text.secondary" className="mb-4">
                Organize products into categories.
              </Typography>
              <Button 
                component={Link} 
                href="/product-category" 
                variant="outlined" 
                color="primary" 
                fullWidth
              >
                Manage Categories
              </Button>
            </CardContent>
          </Card>
        </div>

        <div>
           <Card className="h-full hover:shadow-lg transition-shadow">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Profile
              </Typography>
              <Typography variant="body2" color="text.secondary" className="mb-4">
                View your personal information.
              </Typography>
              <Button 
                component={Link} 
                href="/profile" 
                variant="outlined" 
                color="secondary" 
                fullWidth
              >
                View Profile
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
