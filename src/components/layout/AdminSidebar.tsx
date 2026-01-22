import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  BarChart3,
  Users,
  Settings,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Bell,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useSidebar } from '@/contexts/SidebarContext';
import { PermissionGuard } from '@/components/auth/ProtectedRoute';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', roles: ['owner', 'manager'] },
  { icon: Package, label: 'Inventory Master', path: '/inventory', roles: ['owner', 'manager'] },
  { icon: ClipboardList, label: 'Stock Management', path: '/stock', roles: ['owner', 'manager', 'storekeeper'] },
  { icon: BarChart3, label: 'Reports & Variance', path: '/reports', permissions: ['view_reports'] },
  { icon: Users, label: 'User Management', path: '/users', permissions: ['manage_users'] },
];

// const bottomNavItems = [
//   { icon: Settings, label: 'Settings', path: '/settings' },
// ];

export function AdminSidebar() {
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebar();
  const location = useLocation();
  const { user } = useAuth();

  const hasAccess = (item: any) => {
    if (!user) return false;
    if (item.roles) {
      return item.roles.includes(user.role);
    }
    if (item.permissions) {
      return item.permissions.some((permission: any) => user.permissions.includes(permission));
    }
    return true;
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-50 flex h-screen flex-col bg-sidebar transition-all duration-300',
          // Desktop behavior
          'lg:translate-x-0',
          collapsed ? 'lg:w-20' : 'lg:w-64',
          // Mobile behavior
          'lg:z-40',
          mobileOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'
        )}
      >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        {(!collapsed || mobileOpen) && (
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center">
              <img 
                src="/99rotiwala-logo.png" 
                alt="99 Rotiwala Logo" 
                className="h-8 w-8 object-contain"
              />
            </div>
            <div className="lg:block hidden">
              <h1 className="text-lg font-bold text-sidebar-foreground">99 Rotiwala</h1>
              <p className="text-xs text-sidebar-foreground/60">Kitchen Management</p>
            </div>
            <div className="lg:hidden block">
              <h1 className="text-lg font-bold text-sidebar-foreground">99 Rotiwala</h1>
              <p className="text-xs text-sidebar-foreground/60">Kitchen Management</p>
            </div>
          </div>
        )}
        {collapsed && !mobileOpen && (
          <div className="flex h-10 w-10 items-center justify-center hidden lg:flex">
            <img 
              src="/99rotiwala-logo.png" 
              alt="99 Rotiwala Logo" 
              className="h-6 w-6 object-contain"
            />
          </div>
        )}
        
        {/* Collapse Button - Desktop only */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex h-8 w-8 items-center justify-center p-0 text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>

        {/* Close Button - Mobile only */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden flex h-8 w-8 items-center justify-center p-0 text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>

      {/* Navigation */}
      <nav className={cn('flex-1 overflow-y-auto', collapsed && !mobileOpen ? 'space-y-2 p-2' : 'space-y-1 p-3')}>
        <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/40">
          {(!collapsed || mobileOpen) && 'Main Menu'}
        </div>
        {navItems.filter(hasAccess).map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center rounded-xl text-sm font-medium transition-all duration-200',
                collapsed && !mobileOpen ? 'justify-center h-12 w-12 mx-auto' : 'gap-3 px-3 py-3',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-primary shadow-sm'
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
              )}
            >
              <item.icon className={cn('h-5 w-5 flex-shrink-0', isActive && 'text-sidebar-primary')} />
              {(!collapsed || mobileOpen) && <span>{item.label}</span>}
              {(!collapsed || mobileOpen) && item.label === 'Dashboard' && (
                <span className="ml-auto bg-destructive text-destructive-foreground text-[10px] px-1.5 py-0.5 rounded-full">
                  3
                </span>
              )}
            </NavLink>
          );
        })}

      </nav>

      {/* Bottom Navigation */}
      {/* <div className="border-t border-sidebar-border p-3">
        {bottomNavItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={cn(
              'flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200',
              location.pathname === item.path
                ? 'bg-sidebar-accent text-sidebar-primary'
                : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
            )}
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </div> */}
    </aside>
    </>
  );
}
