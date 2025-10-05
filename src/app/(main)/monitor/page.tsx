import { AppHeader } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SensorTable } from '@/components/monitor/sensor-table';
import { sensors } from '@/lib/mock-data';

export default function MonitorPage() {
  return (
    <>
      <AppHeader title="Real-time Monitor" />
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <Card>
            <CardHeader>
                <CardTitle className='font-headline'>Sensor Data</CardTitle>
                <CardDescription>Live feed of all sensors across your projects.</CardDescription>
            </CardHeader>
            <CardContent>
                <SensorTable sensors={sensors} />
            </CardContent>
        </Card>
      </main>
    </>
  );
}
