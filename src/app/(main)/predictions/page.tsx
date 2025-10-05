import { AppHeader } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PredictionForm } from '@/components/predictions/prediction-form';

export default function PredictionsPage() {
  return (
    <>
      <AppHeader title="Predictive Analysis" />
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Generate Forecast</CardTitle>
                <CardDescription>Use our AI to predict future sensor values and anticipate trends. The AI will decide if a short-term or long-term forecast is more appropriate.</CardDescription>
            </CardHeader>
            <CardContent>
                <PredictionForm />
            </CardContent>
        </Card>
      </main>
    </>
  );
}
