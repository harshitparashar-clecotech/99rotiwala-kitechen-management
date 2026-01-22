import { MapPin, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Branch } from '@/types';

interface BranchData {
  branch: Branch;
  todaySales: number;
  ordersCount: number;
  alertsCount: number;
  status: 'healthy' | 'warning' | 'critical';
}

interface BranchOverviewProps {
  branches: BranchData[];
  className?: string;
}

export function BranchOverview({ branches, className }: BranchOverviewProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const getStatusIcon = (status: BranchData['status']) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-warning" />;
      case 'critical':
        return <AlertTriangle className="h-4 w-4 text-destructive" />;
    }
  };

  const getStatusClass = (status: BranchData['status']) => {
    switch (status) {
      case 'healthy':
        return 'bg-success/10 border-success/20';
      case 'warning':
        return 'bg-warning/10 border-warning/20';
      case 'critical':
        return 'bg-destructive/10 border-destructive/20';
    }
  };

  return (
    <div className={cn('rounded-xl border bg-card p-6', className)}>
      <div className="flex items-center gap-2">
        <MapPin className="h-5 w-5 text-primary" />
        <h3 className="font-semibold">Branch Overview</h3>
      </div>

      <div className="mt-4 grid gap-3">
        {branches.map((data, index) => (
          <div
            key={data.branch.id}
            className={cn(
              'flex items-center justify-between rounded-xl border p-4 transition-all hover:shadow-md animate-slide-up',
              getStatusClass(data.status)
            )}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-3">
              {getStatusIcon(data.status)}
              <div>
                <p className="font-medium">{data.branch.name}</p>
                <p className="text-sm text-muted-foreground">{data.branch.location}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold">{formatCurrency(data.todaySales)}</p>
              <p className="text-sm text-muted-foreground">{data.ordersCount} orders</p>
            </div>
            {data.alertsCount > 0 && (
              <div className="ml-4 flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-xs font-bold text-destructive-foreground">
                {data.alertsCount}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
