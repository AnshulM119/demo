import { AppHeader } from '@/components/layout/header';
import { MetricCard } from '@/components/dashboard/metric-card';
import { OverviewChart } from '@/components/dashboard/overview-chart';
import { LiveAlerts } from '@/components/dashboard/live-alerts';
import { metrics } from '@/lib/mock-data';

export default function DashboardPage() {
  return (
    <>
      <AppHeader title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.title} metric={metric} />
          ))}
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <OverviewChart />
          </div>
          <div>
            <LiveAlerts />
          </div>
        </div>
      </main>
    </>
  );
}
