import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export default function DefaultRedirect() {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect based on user role
  switch (user.role) {
    case 'owner':
    case 'manager':
      return <Navigate to="/dashboard" replace />;
    case 'storekeeper':
      return <Navigate to="/stock" replace />;
    default:
      return <Navigate to="/unauthorized" replace />;
  }
}