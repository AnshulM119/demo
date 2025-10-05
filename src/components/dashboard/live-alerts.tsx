import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { alerts } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export function LiveAlerts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Live Alerts</CardTitle>
        <CardDescription>
          Critical events happening across your projects right now.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className="flex items-start gap-4">
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium leading-none">
                    {alert.sensor}
                  </p>
                  <Badge
                    variant={
                      alert.severity === 'Critical'
                        ? 'destructive'
                        : 'secondary'
                    }
                    className={cn({
                      'bg-red-500/20 text-red-500 dark:bg-red-500/10 dark:text-red-400': alert.severity === 'Critical',
                      'bg-yellow-500/20 text-yellow-500 dark:bg-yellow-500/10 dark:text-yellow-400': alert.severity === 'High',
                      'bg-blue-500/20 text-blue-500 dark:bg-blue-500/10 dark:text-blue-400': alert.severity === 'Medium',
                    })}
                  >
                    {alert.severity}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {alert.message}
                </p>
                <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
