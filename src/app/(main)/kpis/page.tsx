import { AppHeader } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { kpis } from '@/lib/mock-data';
import { KpiProgress } from '@/components/kpis/kpi-progress';
import { Download } from 'lucide-react';

export default function KpisPage() {
  return (
    <>
      <AppHeader title="KPIs / SDG Report" />
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <Card>
            <CardHeader className="flex-row items-center justify-between">
                <div>
                    <CardTitle className="font-headline">Sustainability Goals</CardTitle>
                    <CardDescription>Progress towards United Nations Sustainable Development Goals.</CardDescription>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export PDF</Button>
                    <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export CSV</Button>
                </div>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                {kpis.map((kpi) => (
                    <KpiProgress key={kpi.id} kpi={kpi} />
                ))}
            </CardContent>
        </Card>
      </main>
    </>
  );
}
