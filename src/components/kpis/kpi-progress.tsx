import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { Kpi } from '@/lib/types';

type KpiProgressProps = {
    kpi: Kpi;
};

export function KpiProgress({ kpi }: KpiProgressProps) {
    const progressValue = (kpi.current / kpi.goal) * 100;

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-headline">SDG {kpi.sdg}</CardTitle>
                    <span className="text-xl font-bold text-primary">{kpi.current}%</span>
                </div>
                <CardDescription>{kpi.title}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    <Progress value={progressValue} />
                    <p className="text-sm text-muted-foreground">{kpi.description}</p>
                </div>
            </CardContent>
        </Card>
    );
}
