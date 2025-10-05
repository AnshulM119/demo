import { AppHeader } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertsTable } from '@/components/alerts/alerts-table';
import { alerts } from '@/lib/mock-data';

export default function AlertsPage() {
  return (
    <>
      <AppHeader title="Alert Management" />
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <Card>
            <CardHeader>
                <CardTitle className='font-headline'>All Alerts</CardTitle>
                <CardDescription>View and manage all system alerts.</CardDescription>
            </CardHeader>
            <CardContent>
                <AlertsTable alerts={alerts} />
            </CardContent>
        </Card>
      </main>
    </>
  );
}
