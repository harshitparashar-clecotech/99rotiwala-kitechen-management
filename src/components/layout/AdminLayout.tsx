import { ReactNode } from 'react';
import { AdminSidebar } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';
import { useSidebar } from '@/contexts/SidebarContext';

interface AdminLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export function AdminLayout({ children, title, subtitle }: AdminLayoutProps) {
  const { collapsed } = useSidebar();
  
  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      <div className={`transition-all duration-300 ${
        collapsed 
          ? 'lg:ml-20 ml-0' 
          : 'lg:ml-64 ml-0'
      }`}>
        <AdminHeader title={title} subtitle={subtitle} />
        <main className="p-3 sm:p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
