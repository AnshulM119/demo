'use server';
/**
 * @fileOverview A predictive analysis AI agent that uses an LLM tool to decide forecast horizon.
 *
 * - predictiveAnalysisWithLLMTool - A function that handles the plant diagnosis process.
 * - PredictiveAnalysisWithLLMToolInput - The input type for the predictiveAnalysisWithLLMTool function.
 * - PredictiveAnalysisWithLLMToolOutput - The return type for the predictiveAnalysisWithLLMTool function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictiveAnalysisWithLLMToolInputSchema = z.object({
  sensorId: z.string().describe('The ID of the sensor to fetch data for.'),
  currentValue: z.number().describe('The current value of the sensor.'),
});
export type PredictiveAnalysisWithLLMToolInput = z.infer<typeof PredictiveAnalysisWithLLMToolInputSchema>;

const PredictiveAnalysisWithLLMToolOutputSchema = z.object({
  forecast: z.string().describe('The forecast for the sensor data.'),
  horizon: z.string().describe('The forecast horizon used (short-term or long-term).'),
});
export type PredictiveAnalysisWithLLMToolOutput = z.infer<typeof PredictiveAnalysisWithLLMToolOutputSchema>;

export async function predictiveAnalysisWithLLMTool(input: PredictiveAnalysisWithLLMToolInput): Promise<PredictiveAnalysisWithLLMToolOutput> {
  return predictiveAnalysisWithLLMToolFlow(input);
}

const decideForecastHorizon = ai.defineTool({
  name: 'decideForecastHorizon',
  description: 'Decides whether a short-term or long-term forecast is more appropriate based on the current sensor value.',
  inputSchema: z.object({
    currentValue: z.number().describe('The current value of the sensor.'),
  }),
  outputSchema: z.enum(['short-term', 'long-term']),
}, async (input) => {
  // Implement logic to decide on the forecast horizon based on the current value.
  // This is a placeholder; replace with actual decision-making logic.
  if (input.currentValue > 50) {
    return 'long-term';
  }
  return 'short-term';
});

const prompt = ai.definePrompt({
  name: 'predictiveAnalysisWithLLMToolPrompt',
  input: {schema: PredictiveAnalysisWithLLMToolInputSchema},
  output: {schema: PredictiveAnalysisWithLLMToolOutputSchema},
  tools: [decideForecastHorizon],
  prompt: `You are an AI assistant helping to forecast sensor data for sustainability projects.
  Based on the current sensor value, decide whether a short-term or long-term forecast is more appropriate using the decideForecastHorizon tool.
  Then, provide a forecast for the sensor data.

  Sensor ID: {{{sensorId}}}
  Current Value: {{{currentValue}}}

  Tool Call Result: {{toolResult}}

  Forecast:`,
});

const predictiveAnalysisWithLLMToolFlow = ai.defineFlow(
  {
    name: 'predictiveAnalysisWithLLMToolFlow',
    inputSchema: PredictiveAnalysisWithLLMToolInputSchema,
    outputSchema: PredictiveAnalysisWithLLMToolOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      forecast: output?.forecast ?? 'No forecast available.',
      horizon: 'short-term', // TODO: Actually get this from the tool call result
    };
  }
);
