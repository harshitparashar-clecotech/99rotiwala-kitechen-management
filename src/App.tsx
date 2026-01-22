import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { SidebarProvider } from "@/contexts/SidebarContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

// Admin Pages
import Dashboard from "./pages/Dashboard";
import InventoryMaster from "./pages/InventoryMaster";
import StockManagement from "./pages/StockManagement";
import ReportsVariance from "./pages/ReportsVariance";
import UserManagement from "./pages/UserManagement";

// Authentication Pages
import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";
import DefaultRedirect from "./components/DefaultRedirect";


import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <SidebarProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
            
            {/* Admin Web App Routes (Email-based access) */}
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <DefaultRedirect />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute requiredRole={['owner', 'manager']}>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/inventory" 
              element={
                <ProtectedRoute requiredRole={['owner', 'manager']}>
                  <InventoryMaster />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/stock" 
              element={
                <ProtectedRoute requiredRole={['owner', 'manager', 'storekeeper']}>
                  <StockManagement />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/reports" 
              element={
                <ProtectedRoute requiredPermission={['view_reports']}>
                  <ReportsVariance />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/users" 
              element={
                <ProtectedRoute requiredPermission={['manage_users']}>
                  <UserManagement />
                </ProtectedRoute>
              } 
            />
            
            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        </TooltipProvider>
      </SidebarProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
