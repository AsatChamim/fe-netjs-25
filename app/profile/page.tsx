'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { Card, CardContent, Typography, Avatar, Divider, Button } from '@mui/material';
import Link from 'next/link';

export default function ProfilePage() {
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
    <div className="container mx-auto max-w-2xl p-6">
      <Card className="shadow-lg">
        <div className="bg-gray-800 h-32 w-full relative">
            <Avatar 
                className="absolute -bottom-12 left-8 border-4 border-white"
                sx={{ width: 100, height: 100, fontSize: '2.5rem' }}
            >
                {user.name.charAt(0).toUpperCase()}
            </Avatar>
        </div>
        <CardContent className="pt-16 px-8 pb-8">
          <div className="flex justify-between items-start">
             <div>
                <Typography variant="h4" className="font-bold">
                    {user.name}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    {user.email}
                </Typography>
             </div>
                <Button 
                    component={Link} 
                    href="/account"
                    variant="outlined" 
                    size="small"
                >
                    Edit Profile
                </Button>
          </div>
          
          <Divider className="my-6" />

          <Typography variant="h6" gutterBottom>
            User Information
          </Typography>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
                <Typography variant="subtitle2" color="text.secondary">
                    User ID
                </Typography>
                <Typography variant="body1">
                    {user.id}
                </Typography>
            </div>
            <div>
                <Typography variant="subtitle2" color="text.secondary">
                    Email
                </Typography>
                <Typography variant="body1">
                    {user.email}
                </Typography>
            </div>
            {/* Add more fields here if available in user object */}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
