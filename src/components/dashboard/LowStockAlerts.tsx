import { Package, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Ingredient } from '@/types';
import { cn } from '@/lib/utils';

interface LowStockAlertsProps {
  ingredients: Ingredient[];
  className?: string;
}

export function LowStockAlerts({ ingredients, className }: LowStockAlertsProps) {
  const lowStockItems = ingredients.filter(
    (item) => item.currentStock <= item.lowStockThreshold
  );

  const getStockPercentage = (current: number, threshold: number) => {
    return Math.min((current / threshold) * 100, 100);
  };

  const getStockStatus = (current: number, threshold: number) => {
    const percentage = (current / threshold) * 100;
    if (percentage <= 25) return 'critical';
    if (percentage <= 50) return 'warning';
    return 'low';
  };

  return (
    <div className={cn('rounded-xl border bg-card p-6 h-full', className)}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Package className="h-5 w-5 text-warning" />
          <h3 className="font-semibold text-lg">Low Stock Alerts</h3>
          <span className="rounded-full bg-warning/10 px-2.5 py-0.5 text-xs font-medium text-warning">
            {lowStockItems.length}
          </span>
        </div>
        <Button variant="ghost" size="sm" className="gap-1 text-sm hover:bg-accent">
          View All <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-3 overflow-hidden">
        {lowStockItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
              <Package className="h-6 w-6 text-success" />
            </div>
            <p className="mt-3 text-sm font-medium">All Stock Levels Normal</p>
            <p className="text-sm text-muted-foreground">No items need reordering</p>
          </div>
        ) : (
          lowStockItems.slice(0, 5).map((item) => {
            const status = getStockStatus(item.currentStock, item.lowStockThreshold);
            return (
              <div key={item.id} className="animate-slide-up rounded-lg border border-border/40 p-3 transition-all hover:border-border/60 hover:shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'flex h-8 w-8 items-center justify-center rounded-lg',
                        status === 'critical' && 'bg-destructive/10',
                        status === 'warning' && 'bg-warning/10',
                        status === 'low' && 'bg-info/10'
                      )}
                    >
                      <AlertCircle
                        className={cn(
                          'h-4 w-4',
                          status === 'critical' && 'text-destructive',
                          status === 'warning' && 'text-warning',
                          status === 'low' && 'text-info'
                        )}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.currentStock} {item.unit} remaining
                      </p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="text-xs shrink-0">
                    Reorder
                  </Button>
                </div>
                <Progress
                  value={getStockPercentage(item.currentStock, item.lowStockThreshold)}
                  className={cn(
                    'h-1.5',
                    status === 'critical' && '[&>div]:bg-destructive',
                    status === 'warning' && '[&>div]:bg-warning',
                    status === 'low' && '[&>div]:bg-info'
                  )}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
