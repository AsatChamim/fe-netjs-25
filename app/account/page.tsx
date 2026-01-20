'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { Card, CardContent, Typography, TextField, Button, Alert } from '@mui/material';

export default function AccountPage() {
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
      <Typography variant="h4" className="mb-6 font-bold text-gray-800">
        Account Settings
      </Typography>

      <Alert severity="info" className="mb-6">
        Update profile functionality is coming soon.
      </Alert>

      <Card className="shadow-md">
        <CardContent className="p-6">
          <Typography variant="h6" gutterBottom className="mb-4">
            Personal Details
          </Typography>
          
          <form className="space-y-4">
            <TextField
              label="Full Name"
              variant="outlined"
              fullWidth
              defaultValue={user.name}
              InputProps={{
                readOnly: true,
              }}
              helperText="Contact admin to change name"
            />
             <TextField
              label="Email Address"
              variant="outlined"
              fullWidth
              defaultValue={user.email}
              InputProps={{
                readOnly: true,
              }}
               helperText="Email cannot be changed"
            />
            
            <div className="pt-4">
                <Button variant="contained" color="primary" disabled>
                    Save Changes
                </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-md mt-6">
        <CardContent className="p-6">
             <Typography variant="h6" gutterBottom className="mb-4 text-red-600">
                Danger Zone
            </Typography>
            <Typography variant="body2" className="mb-4">
                Once you delete your account, there is no going back. Please be certain.
            </Typography>
             <Button variant="outlined" color="error">
                Delete Account
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
