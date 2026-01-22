import { useEffect, useState } from 'react';
import { TrendingUp, ShoppingCart, Package, IndianRupee } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SalesData {
  totalOrders: number;
  totalRevenue: number;
  totalCOGS: number;
  grossProfit: number;
}

interface LiveSalesTickerProps {
  data: SalesData;
  className?: string;
}

export function LiveSalesTicker({ data, className }: LiveSalesTickerProps) {
  const [animatedValues, setAnimatedValues] = useState(data);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    setIsUpdating(true);
    const timer = setTimeout(() => {
      setAnimatedValues(data);
      setIsUpdating(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [data]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const profitMargin = ((data.grossProfit / data.totalRevenue) * 100).toFixed(1);

  return (
    <div className={cn('rounded-2xl bg-gradient-primary p-4 sm:p-6 text-primary-foreground', className)}>
      <div className="flex items-center justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-success" />
            <span className="text-xs sm:text-sm font-medium opacity-80">Live Sales Today</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold truncate">{formatCurrency(animatedValues.totalRevenue)}</h2>
          <p className="mt-1 text-xs sm:text-sm opacity-70">{animatedValues.totalOrders} orders</p>
        </div>
        <div className="flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-white/10 shrink-0">
          <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8" />
        </div>
      </div>

      <div className="mt-4 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-4">
        <div className="rounded-xl bg-white/10 p-2 sm:p-3">
          <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm opacity-70">
            <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden xs:inline">Orders</span>
          </div>
          <p className={cn('mt-1 text-lg sm:text-xl font-bold', isUpdating && 'opacity-50 transition-opacity')}>
            {animatedValues.totalOrders}
          </p>
        </div>

        <div className="rounded-xl bg-white/10 p-2 sm:p-3">
          <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm opacity-70">
            <Package className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden xs:inline">COGS</span>
          </div>
          <p className={cn('mt-1 text-sm sm:text-lg lg:text-xl font-bold truncate', isUpdating && 'opacity-50 transition-opacity')}>
            {formatCurrency(animatedValues.totalCOGS)}
          </p>
        </div>

        <div className="rounded-xl bg-white/10 p-2 sm:p-3">
          <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm opacity-70">
            <IndianRupee className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden xs:inline">Profit</span>
          </div>
          <p className={cn('mt-1 text-lg sm:text-xl font-bold text-success', isUpdating && 'opacity-50 transition-opacity')}>
            {profitMargin}%
          </p>
        </div>
      </div>
    </div>
  );
}
