'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Bot, Loader2 } from 'lucide-react';
import { getPrediction } from '@/app/actions';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { sensors } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import type { PredictiveAnalysisWithLLMToolOutput } from '@/ai/flows/predictive-analysis-llm-tool';


const formSchema = z.object({
  sensorId: z.string().min(1, 'Please select a sensor.'),
  currentValue: z.coerce.number().min(0, 'Value must be a positive number.'),
});

export function PredictionForm() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  const [predictionResult, setPredictionResult] = React.useState<PredictiveAnalysisWithLLMToolOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sensorId: '',
      currentValue: 0,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setPredictionResult(null);
    const result = await getPrediction(values);
    setIsLoading(false);

    if (result.success && result.data) {
        setPredictionResult(result.data);
      toast({
        title: 'Prediction Generated',
        description: 'The forecast has been successfully created.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Prediction Failed',
        description: result.error || 'An unknown error occurred.',
      });
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="sensorId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Sensor</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a sensor to forecast" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {sensors.map((sensor) => (
                      <SelectItem key={sensor.id} value={sensor.id}>
                        {sensor.name} ({sensor.id})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormDescription>
                  Choose the sensor you want to generate a prediction for.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="currentValue"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Current Value</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g., 85" {...field} />
                </FormControl>
                <FormDescription>
                  Enter the current sensor reading to seed the prediction.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Bot className="mr-2 h-4 w-4" />
            )}
            Generate Forecast
          </Button>
        </form>
      </Form>
      <div>
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="font-headline">AI Forecast</CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading && (
                    <div className="flex items-center justify-center h-48">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                )}
                {predictionResult && !isLoading && (
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-semibold">Forecast</h3>
                            <p className="text-muted-foreground">{predictionResult.forecast}</p>
                        </div>
                        <div>
                            <h3 className="font-semibold">Horizon</h3>
                            <p className="text-muted-foreground capitalize">{predictionResult.horizon}</p>
                        </div>
                    </div>
                )}
                {!predictionResult && !isLoading && (
                     <div className="flex items-center justify-center h-48 text-muted-foreground">
                        <p>Your prediction will appear here.</p>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
