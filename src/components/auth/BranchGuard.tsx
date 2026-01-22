import { ReactNode } from 'react';
import { useAuth } from '@/contexts/AuthContext';

interface BranchGuardProps {
  children: ReactNode;
  requiredBranch?: string;
  fallback?: ReactNode;
}

export function BranchGuard({ children, requiredBranch, fallback }: BranchGuardProps) {
  const { canAccessBranch } = useAuth();

  if (requiredBranch && !canAccessBranch(requiredBranch)) {
    return fallback || null;
  }

  return <>{children}</>;
}

// Hook to filter data by user's accessible branches
export function useFilterByBranch<T extends { branchId?: string }>(data: T[]): T[] {
  const { canAccessBranch } = useAuth();
  
  return data.filter(item => 
    !item.branchId || canAccessBranch(item.branchId)
  );
}