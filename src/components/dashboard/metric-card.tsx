import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Metric } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ArrowUp, ArrowDown } from 'lucide-react';

type MetricCardProps = {
  metric: Metric;
};

export function MetricCard({ metric }: MetricCardProps) {
  const isIncrease = metric.changeType === 'increase';

  return (
    <Card className="relative overflow-hidden bg-card/60 backdrop-blur-sm transition-transform hover:scale-105 hover:-rotate-1 duration-300 ease-in-out">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary-foreground opacity-50" />
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
        <metric.icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-headline">{metric.value}</div>
        <p
          className={cn(
            'text-xs text-muted-foreground flex items-center',
            isIncrease ? 'text-green-500' : 'text-red-500'
          )}
        >
          {isIncrease ? (
            <ArrowUp className="h-4 w-4 mr-1" />
          ) : (
            <ArrowDown className="h-4 w-4 mr-1" />
          )}
          {metric.change} from last month
        </p>
      </CardContent>
    </Card>
  );
}
