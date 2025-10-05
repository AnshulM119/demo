
'use server'

import { predictiveAnalysisWithLLMTool, type PredictiveAnalysisWithLLMToolInput } from '@/ai/flows/predictive-analysis-llm-tool'

export async function getPrediction(data: PredictiveAnalysisWithLLMToolInput) {
  try {
    const result = await predictiveAnalysisWithLLMTool(data);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get prediction.' };
  }
}
