import { AlertTriangle, AlertCircle, CheckCircle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Alert } from '@/types';

interface AlertBoxProps {
  alerts: Alert[];
  onDismiss?: (id: string) => void;
  className?: string;
}

export function AlertBox({ alerts, onDismiss, className }: AlertBoxProps) {
  const getAlertIcon = (severity: Alert['severity']) => {
    switch (severity) {
      case 'high':
        return <AlertTriangle className="h-5 w-5" />;
      case 'medium':
        return <AlertCircle className="h-5 w-5" />;
      case 'low':
        return <Info className="h-5 w-5" />;
    }
  };

  const getAlertClass = (severity: Alert['severity']) => {
    switch (severity) {
      case 'high':
        return 'alert-box-danger pulse-alert';
      case 'medium':
        return 'alert-box-warning';
      case 'low':
        return 'alert-box-success';
    }
  };

  const highAlerts = alerts.filter((a) => a.severity === 'high' && !a.isRead);

  if (highAlerts.length === 0) return null;

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex items-center gap-2">
        <AlertTriangle className="h-5 w-5 text-destructive" />
        <h3 className="font-semibold text-destructive">Red Alerts</h3>
        <span className="rounded-full bg-destructive px-2 py-0.5 text-xs font-medium text-destructive-foreground">
          {highAlerts.length}
        </span>
      </div>
      <div className="space-y-2">
        {highAlerts.map((alert) => (
          <div
            key={alert.id}
            className={cn(getAlertClass(alert.severity), 'flex items-start justify-between animate-slide-up')}
          >
            <div className="flex items-start gap-3">
              {getAlertIcon(alert.severity)}
              <div>
                <p className="font-medium">{alert.message}</p>
                <p className="mt-1 text-sm opacity-75">
                  {alert.branchName} • {new Date(alert.createdAt).toLocaleTimeString()}
                </p>
              </div>
            </div>
            {onDismiss && (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 opacity-50 hover:opacity-100"
                onClick={() => onDismiss(alert.id)}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
