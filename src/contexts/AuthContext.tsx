import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  hasPermission: (permission: string) => boolean;
  isRole: (role: string) => boolean;
  canAccessBranch: (branchId: string) => boolean;
  getUserBranches: () => string[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user database - in production this would come from your backend
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Ramesh Kumar',
    role: 'owner',
    pin: '1234',
    branchId: 'all', // Owner can access all branches
    permissions: ['approve_po', 'create_po', 'log_wastage', 'log_staff_meal', 'receive_stock', 'closing_stock', 'view_reports', 'manage_recipes', 'manage_users'],
    isActive: true
  },
  {
    id: '2',
    name: 'Priya Sharma',
    role: 'manager',
    pin: '2345',
    branchId: '1', // Manager of Vijay Nagar branch
    permissions: ['create_po', 'log_wastage', 'log_staff_meal', 'receive_stock', 'closing_stock', 'view_reports', 'manage_recipes'],
    isActive: true
  },
  {
    id: '3',
    name: 'Anjali Mehta',
    role: 'manager',
    pin: '3456',
    branchId: '2', // Manager of Palasia branch
    permissions: ['create_po', 'log_wastage', 'log_staff_meal', 'receive_stock', 'closing_stock', 'view_reports', 'manage_recipes'],
    isActive: true
  },
  {
    id: '4',
    name: 'Vikram Singh',
    role: 'storekeeper',
    pin: '4567',
    branchId: '1', // Storekeeper at Vijay Nagar branch
    permissions: ['receive_stock', 'closing_stock', 'log_wastage'],
    isActive: true
  },
  {
    id: '5',
    name: 'Rajesh Gupta',
    role: 'storekeeper',
    pin: '5678',
    branchId: '3', // Storekeeper at Sarafa branch
    permissions: ['receive_stock', 'closing_stock', 'log_wastage'],
    isActive: true
  }
];

// Email-based login for web app
const webUsers = [
  { email: 'ramesh@kitchen.com', password: 'admin123', userId: '1' },
  { email: 'priya@kitchen.com', password: 'manager123', userId: '2' }, // Vijay Nagar manager
  { email: 'anjali@kitchen.com', password: 'manager123', userId: '3' }, // Palasia manager
  { email: 'vikram@kitchen.com', password: 'store123', userId: '4' }, // Vijay Nagar storekeeper
  { email: 'rajesh@kitchen.com', password: 'store123', userId: '5' } // Sarafa storekeeper
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored auth data on app load
    const storedUser = localStorage.getItem('auth_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const webUser = webUsers.find(u => u.email === email && u.password === password);
    if (webUser) {
      const userData = mockUsers.find(u => u.id === webUser.userId);
      if (userData) {
        setUser(userData);
        localStorage.setItem('auth_user', JSON.stringify(userData));
        setIsLoading(false);
        return true;
      }
    }
    
    setIsLoading(false);
    return false;
  };


  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth_user');
  };

  const hasPermission = (permission: string): boolean => {
    return user?.permissions.includes(permission as any) || false;
  };

  const isRole = (role: string): boolean => {
    return user?.role === role;
  };

  const canAccessBranch = (branchId: string): boolean => {
    if (!user) return false;
    // Owner can access all branches
    if (user.role === 'owner' || user.branchId === 'all') return true;
    // Other roles can only access their assigned branch
    return user.branchId === branchId;
  };

  const getUserBranches = (): string[] => {
    if (!user) return [];
    // Owner can see all branches
    if (user.role === 'owner' || user.branchId === 'all') return ['1', '2', '3', '4'];
    // Other roles can only see their branch
    return [user.branchId];
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isLoading,
    hasPermission,
    isRole,
    canAccessBranch,
    getUserBranches
  };

  return (
    <AuthContext.Provider value={value}>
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