import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useAuth } from '@/contexts/AuthContext';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { AlertBox } from '@/components/dashboard/AlertBox';
import { LiveSalesTicker } from '@/components/dashboard/LiveSalesTicker';
import { LowStockAlerts } from '@/components/dashboard/LowStockAlerts';
import { BranchOverview } from '@/components/dashboard/BranchOverview';
import { 
  ShoppingCart, 
  Package, 
  TrendingUp, 
  Users,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { alerts, ingredients, branches, salesMetrics } from '@/data/mockData';

export default function Dashboard() {
  const { user, getUserBranches, canAccessBranch } = useAuth();
  const [activeAlerts, setActiveAlerts] = useState(alerts);

  const handleDismissAlert = (id: string) => {
    setActiveAlerts((prev) => prev.filter((alert) => alert.id !== id));
  };

  // Filter data based on user's accessible branches
  const userBranches = getUserBranches();
  const accessibleBranches = branches.filter(branch => canAccessBranch(branch.id));
  const filteredAlerts = activeAlerts.filter(alert => canAccessBranch(alert.branchId));
  const filteredIngredients = ingredients.filter(ingredient => 
    // For now, assume ingredients belong to user's branches
    userBranches.length === 0 || userBranches.includes('1') // Default branch filtering
  );

  const branchData = accessibleBranches.map((branch, index) => ({
    branch,
    todaySales: [42850, 35200, 28500, 22100][parseInt(branch.id) - 1] || 0,
    ordersCount: [247, 198, 156, 124][parseInt(branch.id) - 1] || 0,
    alertsCount: filteredAlerts.filter(alert => alert.branchId === branch.id).length,
    status: (['healthy', 'healthy', 'warning', 'healthy'] as const)[parseInt(branch.id) - 1] || 'healthy',
  }));

  // Calculate aggregated metrics for user's accessible branches
  const aggregatedMetrics = {
    totalOrders: branchData.reduce((sum, branch) => sum + branch.ordersCount, 0),
    totalRevenue: branchData.reduce((sum, branch) => sum + branch.todaySales, 0),
    totalCOGS: branchData.reduce((sum, branch) => sum + (branch.todaySales * 0.35), 0), // 35% COGS assumption
  };

  return (
    <AdminLayout title="Dashboard" subtitle={`Welcome back, ${user?.name}`}>
      <div className="space-y-6">
        {/* Red Alerts Section */}
        <AlertBox alerts={filteredAlerts} onDismiss={handleDismissAlert} />

        {/* Top Metrics Row */}
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Today's Orders"
            value={aggregatedMetrics.totalOrders}
            icon={<ShoppingCart className="h-6 w-6 text-primary" />}
            trend={{ value: 12.5, label: 'vs yesterday' }}
            variant="accent"
          />
          <MetricCard
            title="Total Revenue"
            value={`₹${(aggregatedMetrics.totalRevenue / 1000).toFixed(1)}K`}
            icon={<TrendingUp className="h-6 w-6 text-success" />}
            trend={{ value: 8.2, label: 'vs yesterday' }}
            variant="success"
          />
          <MetricCard
            title="Raw Material Cost"
            value={`₹${(aggregatedMetrics.totalCOGS / 1000).toFixed(1)}K`}
            icon={<Package className="h-6 w-6 text-warning" />}
            trend={{ value: -3.1, label: 'vs yesterday' }}
            variant="warning"
          />
          <MetricCard
            title="Active Staff"
            value={accessibleBranches.length * 3}
            subtitle={`Across ${accessibleBranches.length} ${accessibleBranches.length === 1 ? 'branch' : 'branches'}`}
            icon={<Users className="h-6 w-6 text-info" />}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-5">
          {/* Live Sales Ticker */}
          <div className="lg:col-span-3">
            <LiveSalesTicker data={salesMetrics.today} />
          </div>

          {/* Low Stock Alerts */}
          <div className="lg:col-span-2">
            <LowStockAlerts ingredients={filteredIngredients} />
          </div>
        </div>

        {/* Branch Overview */}
        <BranchOverview branches={branchData} />

        {/* Quick Stats */}
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border bg-card p-6">
            <h3 className="font-semibold text-muted-foreground">This Week</h3>
            <p className="mt-2 text-3xl font-bold">₹{(salesMetrics.thisWeek.totalRevenue / 1000).toFixed(0)}K</p>
            <div className="mt-2 flex items-center gap-1 text-sm text-success">
              <ArrowUpRight className="h-4 w-4" />
              <span>+15.3% vs last week</span>
            </div>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <h3 className="font-semibold text-muted-foreground">This Month</h3>
            <p className="mt-2 text-3xl font-bold">₹{(salesMetrics.thisMonth.totalRevenue / 100000).toFixed(1)}L</p>
            <div className="mt-2 flex items-center gap-1 text-sm text-success">
              <ArrowUpRight className="h-4 w-4" />
              <span>+22.1% vs last month</span>
            </div>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <h3 className="font-semibold text-muted-foreground">Gross Profit Margin</h3>
            <p className="mt-2 text-3xl font-bold">64.9%</p>
            <div className="mt-2 flex items-center gap-1 text-sm text-destructive">
              <ArrowDownRight className="h-4 w-4" />
              <span>-2.1% vs target</span>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
