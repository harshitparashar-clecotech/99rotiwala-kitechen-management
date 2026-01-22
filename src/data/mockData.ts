import { Branch, Ingredient, MenuItem, Alert, User, Vendor, VarianceItem, WastageLog, PurchaseOrder } from '@/types';

export const branches: Branch[] = [
  { id: '1', name: 'Vijay Nagar', location: 'Main Kitchen', isActive: true },
  { id: '2', name: 'Old Palasia', location: 'Satellite Kitchen', isActive: true },
  { id: '3', name: 'Bhawar Kuan', location: 'Express Outlet', isActive: true },
  { id: '4', name: 'Pune', location: 'Satellite Kitchen', isActive: true },
];

export const ingredients: Ingredient[] = [
  { id: '1', name: 'Basmati Rice', unit: 'kg', lowStockThreshold: 10, currentStock: 25, costPerUnit: 80, category: 'dry-store' },
  { id: '2', name: 'Atta (Wheat Flour)', unit: 'kg', lowStockThreshold: 15, currentStock: 8, costPerUnit: 45, category: 'dry-store' },
  { id: '3', name: 'Ghee', unit: 'kg', lowStockThreshold: 5, currentStock: 3, costPerUnit: 550, category: 'fridge' },
  { id: '4', name: 'Rajma', unit: 'kg', lowStockThreshold: 5, currentStock: 12, costPerUnit: 120, category: 'dry-store' },
  { id: '5', name: 'Butter', unit: 'kg', lowStockThreshold: 3, currentStock: 5, costPerUnit: 480, category: 'fridge' },
  { id: '6', name: 'Onions', unit: 'kg', lowStockThreshold: 20, currentStock: 35, costPerUnit: 30, category: 'dry-store' },
  { id: '7', name: 'Tomatoes', unit: 'kg', lowStockThreshold: 15, currentStock: 12, costPerUnit: 40, category: 'fridge' },
  { id: '8', name: 'Milk', unit: 'l', lowStockThreshold: 20, currentStock: 15, costPerUnit: 60, category: 'fridge' },
  { id: '9', name: 'Paneer', unit: 'kg', lowStockThreshold: 5, currentStock: 8, costPerUnit: 320, category: 'fridge' },
  { id: '10', name: 'Packaging Trays (Large)', unit: 'pcs', lowStockThreshold: 100, currentStock: 250, costPerUnit: 8, category: 'packaging' },
  { id: '11', name: 'Disposable Spoons', unit: 'pcs', lowStockThreshold: 200, currentStock: 180, costPerUnit: 1.5, category: 'packaging' },
  { id: '12', name: 'Cooking Oil', unit: 'l', lowStockThreshold: 10, currentStock: 18, costPerUnit: 140, category: 'dry-store' },
];

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Rajma Chawal',
    category: 'Main Course',
    price: 150,
    isActive: true,
    ingredients: [
      { ingredientId: '1', ingredientName: 'Basmati Rice', quantity: 150, unit: 'g' },
      { ingredientId: '4', ingredientName: 'Rajma', quantity: 100, unit: 'g' },
      { ingredientId: '6', ingredientName: 'Onions', quantity: 50, unit: 'g' },
      { ingredientId: '3', ingredientName: 'Ghee', quantity: 15, unit: 'g' },
    ],
  },
  {
    id: '2',
    name: 'Butter Khichdi',
    category: 'Main Course',
    price: 120,
    isActive: true,
    ingredients: [
      { ingredientId: '1', ingredientName: 'Basmati Rice', quantity: 200, unit: 'g' },
      { ingredientId: '5', ingredientName: 'Butter', quantity: 30, unit: 'g' },
      { ingredientId: '3', ingredientName: 'Ghee', quantity: 10, unit: 'g' },
    ],
  },
  {
    id: '3',
    name: 'Paneer Butter Masala',
    category: 'Main Course',
    price: 220,
    isActive: true,
    ingredients: [
      { ingredientId: '9', ingredientName: 'Paneer', quantity: 150, unit: 'g' },
      { ingredientId: '5', ingredientName: 'Butter', quantity: 40, unit: 'g' },
      { ingredientId: '7', ingredientName: 'Tomatoes', quantity: 100, unit: 'g' },
      { ingredientId: '6', ingredientName: 'Onions', quantity: 50, unit: 'g' },
    ],
  },
  {
    id: '4',
    name: 'Plain Roti',
    category: 'Breads',
    price: 15,
    isActive: true,
    ingredients: [
      { ingredientId: '2', ingredientName: 'Atta (Wheat Flour)', quantity: 50, unit: 'g' },
      { ingredientId: '3', ingredientName: 'Ghee', quantity: 5, unit: 'g' },
    ],
  },
  {
    id: '5',
    name: 'Lassi',
    category: 'Beverages',
    price: 60,
    isActive: true,
    ingredients: [
      { ingredientId: '8', ingredientName: 'Milk', quantity: 200, unit: 'ml' },
    ],
  },
];

export const alerts: Alert[] = [
  {
    id: '1',
    type: 'variance',
    severity: 'high',
    message: '5kg Ghee missing at Bhawar Kuan today',
    branchId: '3',
    branchName: 'Bhawar Kuan',
    createdAt: new Date(),
    isRead: false,
  },
  {
    id: '2',
    type: 'low-stock',
    severity: 'medium',
    message: 'Atta running low (8kg remaining)',
    branchId: '1',
    branchName: 'Vijay Nagar',
    createdAt: new Date(),
    isRead: false,
  },
  {
    id: '3',
    type: 'low-stock',
    severity: 'low',
    message: 'Disposable Spoons below threshold',
    branchId: '1',
    branchName: 'Vijay Nagar',
    createdAt: new Date(),
    isRead: true,
  },
  {
    id: '4',
    type: 'pending-po',
    severity: 'medium',
    message: 'PO #1234 pending approval for 2 days',
    branchId: '2',
    branchName: 'Old Palasia',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    isRead: false,
  },
];

export const users: User[] = [
  {
    id: '1',
    name: 'Ramesh Kumar',
    role: 'owner',
    pin: '1234',
    branchId: 'all',
    permissions: ['approve_po', 'create_po', 'log_wastage', 'log_staff_meal', 'receive_stock', 'closing_stock', 'view_reports', 'manage_recipes', 'manage_users'],
    isActive: true,
  },
  {
    id: '2',
    name: 'Priya Sharma',
    role: 'manager',
    pin: '2345',
    branchId: '1',
    permissions: ['create_po', 'log_wastage', 'log_staff_meal', 'receive_stock', 'closing_stock', 'view_reports', 'manage_recipes'],
    isActive: true,
  },
  {
    id: '3',
    name: 'Anjali Mehta',
    role: 'manager',
    pin: '3456',
    branchId: '2',
    permissions: ['create_po', 'log_wastage', 'log_staff_meal', 'receive_stock', 'closing_stock', 'view_reports', 'manage_recipes'],
    isActive: true,
  },
  {
    id: '4',
    name: 'Vikram Singh',
    role: 'storekeeper',
    pin: '4567',
    branchId: '1',
    permissions: ['receive_stock', 'closing_stock', 'log_wastage'],
    isActive: true,
  },
  {
    id: '5',
    name: 'Rajesh Gupta',
    role: 'storekeeper',
    pin: '5678',
    branchId: '3',
    permissions: ['receive_stock', 'closing_stock', 'log_wastage'],
    isActive: true,
  },
];

export const vendors: Vendor[] = [
  {
    id: '1',
    name: 'Sharma Traders',
    phone: '+91 98765 43210',
    email: 'sharma.traders@email.com',
    address: '123 Market Street, Indore',
    items: ['1', '2', '4', '6'],
  },
  {
    id: '2',
    name: 'Fresh Dairy Farm',
    phone: '+91 87654 32109',
    email: 'freshdairy@email.com',
    address: '45 Dairy Road, Indore',
    items: ['3', '5', '8', '9'],
  },
  {
    id: '3',
    name: 'Veggie Express',
    phone: '+91 76543 21098',
    email: 'veggieexpress@email.com',
    address: '78 Vegetable Market, Indore',
    items: ['6', '7'],
  },
  {
    id: '4',
    name: 'PackRight Solutions',
    phone: '+91 65432 10987',
    email: 'packright@email.com',
    address: '90 Industrial Area, Indore',
    items: ['10', '11'],
  },
];

export const varianceItems: VarianceItem[] = [
  {
    ingredientId: '1',
    ingredientName: 'Basmati Rice',
    openingStock: 30,
    purchases: 20,
    theoreticalConsumption: 24.5,
    expectedStock: 25.5,
    actualStock: 25,
    variance: -0.5,
    variancePercentage: -1.96,
  },
  {
    ingredientId: '3',
    ingredientName: 'Ghee',
    openingStock: 10,
    purchases: 5,
    theoreticalConsumption: 7,
    expectedStock: 8,
    actualStock: 3,
    variance: -5,
    variancePercentage: -62.5,
  },
  {
    ingredientId: '5',
    ingredientName: 'Butter',
    openingStock: 8,
    purchases: 5,
    theoreticalConsumption: 7.2,
    expectedStock: 5.8,
    actualStock: 5,
    variance: -0.8,
    variancePercentage: -13.79,
  },
  {
    ingredientId: '9',
    ingredientName: 'Paneer',
    openingStock: 12,
    purchases: 10,
    theoreticalConsumption: 13.5,
    expectedStock: 8.5,
    actualStock: 8,
    variance: -0.5,
    variancePercentage: -5.88,
  },
];

export const wastageData: WastageLog[] = [
  { id: '1', ingredientId: '1', ingredientName: 'Basmati Rice', quantity: 0.5, unit: 'kg', reason: 'burnt', loggedBy: 'Vikram Singh', loggedAt: new Date(), branchId: '1' },
  { id: '2', ingredientId: '7', ingredientName: 'Tomatoes', quantity: 2, unit: 'kg', reason: 'spoiled', loggedBy: 'Priya Sharma', loggedAt: new Date(Date.now() - 86400000), branchId: '1' },
  { id: '3', ingredientId: '8', ingredientName: 'Milk', quantity: 1, unit: 'l', reason: 'expired', loggedBy: 'Anjali Mehta', loggedAt: new Date(Date.now() - 172800000), branchId: '2' },
  { id: '4', ingredientId: '9', ingredientName: 'Paneer', quantity: 0.3, unit: 'kg', reason: 'dropped', loggedBy: 'Rajesh Gupta', loggedAt: new Date(), branchId: '3' },
];

export const purchaseOrders: PurchaseOrder[] = [
  {
    id: 'PO-001',
    vendorId: '1',
    vendorName: 'Sharma Traders',
    items: [
      { ingredientId: '1', ingredientName: 'Basmati Rice', quantity: 50, unit: 'kg', unitPrice: 80 },
      { ingredientId: '2', ingredientName: 'Atta (Wheat Flour)', quantity: 30, unit: 'kg', unitPrice: 45 },
    ],
    status: 'sent',
    createdAt: new Date(Date.now() - 86400000),
    expectedDelivery: new Date(Date.now() + 86400000),
    totalAmount: 5350,
  },
  {
    id: 'PO-002',
    vendorId: '2',
    vendorName: 'Fresh Dairy Farm',
    items: [
      { ingredientId: '3', ingredientName: 'Ghee', quantity: 10, unit: 'kg', unitPrice: 550 },
      { ingredientId: '8', ingredientName: 'Milk', quantity: 50, unit: 'l', unitPrice: 60 },
    ],
    status: 'draft',
    createdAt: new Date(),
    expectedDelivery: new Date(Date.now() + 172800000),
    totalAmount: 8500,
  },
];

export const salesMetrics = {
  today: {
    totalOrders: 247,
    totalRevenue: 42850,
    totalCOGS: 15420,
    grossProfit: 27430,
  },
  thisWeek: {
    totalOrders: 1523,
    totalRevenue: 284750,
    totalCOGS: 98650,
    grossProfit: 186100,
  },
  thisMonth: {
    totalOrders: 6842,
    totalRevenue: 1245000,
    totalCOGS: 436750,
    grossProfit: 808250,
  },
};

export const wastageBreakdown = [
  { reason: 'Burnt', value: 40, color: 'hsl(var(--chart-5))' },
  { reason: 'Spoiled', value: 25, color: 'hsl(var(--chart-4))' },
  { reason: 'Staff Meal', value: 20, color: 'hsl(var(--chart-3))' },
  { reason: 'Dropped', value: 10, color: 'hsl(var(--chart-2))' },
  { reason: 'Expired', value: 5, color: 'hsl(var(--chart-1))' },
];
