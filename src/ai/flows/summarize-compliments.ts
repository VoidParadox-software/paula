'use server';

/**
 * @fileOverview Generates a daily summary of compliments received, highlighting common themes and emotions.
 *
 * - summarizeCompliments - A function that generates the summary.
 * - SummarizeComplimentsInput - The input type for the summarizeCompliments function.
 * - SummarizeComplimentsOutput - The return type for the summarizeCompliments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeComplimentsInputSchema = z.object({
  compliments: z.array(z.string()).describe('An array of compliments received.'),
});
export type SummarizeComplimentsInput = z.infer<typeof SummarizeComplimentsInputSchema>;

const SummarizeComplimentsOutputSchema = z.object({
  summary: z.string().describe('A summary of the compliments, highlighting common themes and emotions.'),
});
export type SummarizeComplimentsOutput = z.infer<typeof SummarizeComplimentsOutputSchema>;

export async function summarizeCompliments(input: SummarizeComplimentsInput): Promise<SummarizeComplimentsOutput> {
  return summarizeComplimentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeComplimentsPrompt',
  input: {schema: SummarizeComplimentsInputSchema},
  output: {schema: SummarizeComplimentsOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing compliments received by a person.

  Your goal is to identify common themes and emotions expressed in the compliments and create a concise summary.

  Compliments:
  {{#each compliments}}- {{{this}}}\n{{/each}}

  Summary:`,
});

const summarizeComplimentsFlow = ai.defineFlow(
  {
    name: 'summarizeComplimentsFlow',
    inputSchema: SummarizeComplimentsInputSchema,
    outputSchema: SummarizeComplimentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
