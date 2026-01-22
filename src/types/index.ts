// Core Types for Inventory Management System

export interface Branch {
  id: string;
  name: string;
  location: string;
  isActive: boolean;
}

export interface Ingredient {
  id: string;
  name: string;
  unit: 'kg' | 'g' | 'l' | 'ml' | 'pcs' | 'packets';
  lowStockThreshold: number;
  currentStock: number;
  costPerUnit: number;
  category: 'dry-store' | 'fridge' | 'freezer' | 'packaging';
}

export interface RecipeIngredient {
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  ingredients: RecipeIngredient[];
  isActive: boolean;
}

export interface PurchaseOrder {
  id: string;
  vendorId: string;
  vendorName: string;
  items: PurchaseOrderItem[];
  status: 'draft' | 'sent' | 'received' | 'cancelled';
  createdAt: Date;
  expectedDelivery: Date;
  totalAmount: number;
}

export interface PurchaseOrderItem {
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export interface StockTransfer {
  id: string;
  fromBranchId: string;
  fromBranchName: string;
  toBranchId: string;
  toBranchName: string;
  items: TransferItem[];
  status: 'pending' | 'in-transit' | 'received' | 'cancelled';
  createdAt: Date;
}

export interface TransferItem {
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
}

export interface VarianceReport {
  id: string;
  date: Date;
  branchId: string;
  branchName: string;
  items: VarianceItem[];
}

export interface VarianceItem {
  ingredientId: string;
  ingredientName: string;
  openingStock: number;
  purchases: number;
  theoreticalConsumption: number;
  expectedStock: number;
  actualStock: number;
  variance: number;
  variancePercentage: number;
}

export interface WastageLog {
  id: string;
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
  reason: 'burnt' | 'spoiled' | 'dropped' | 'expired' | 'other';
  loggedBy: string;
  loggedAt: Date;
  branchId: string;
}

export interface StaffMeal {
  id: string;
  staffId: string;
  staffName: string;
  menuItemId: string;
  menuItemName: string;
  loggedAt: Date;
  branchId: string;
}

export interface User {
  id: string;
  name: string;
  role: 'owner' | 'manager' | 'storekeeper';
  pin: string;
  branchId: string;
  permissions: Permission[];
  isActive: boolean;
}

export type Permission = 
  | 'approve_po'
  | 'create_po'
  | 'log_wastage'
  | 'log_staff_meal'
  | 'receive_stock'
  | 'closing_stock'
  | 'view_reports'
  | 'manage_recipes'
  | 'manage_users';

export interface Vendor {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  items: string[]; // Ingredient IDs they supply
}

export interface Alert {
  id: string;
  type: 'low-stock' | 'variance' | 'expiry' | 'pending-po';
  severity: 'low' | 'medium' | 'high';
  message: string;
  branchId: string;
  branchName: string;
  createdAt: Date;
  isRead: boolean;
}

export interface SalesData {
  date: Date;
  totalOrders: number;
  totalRevenue: number;
  totalCOGS: number;
  grossProfit: number;
}

