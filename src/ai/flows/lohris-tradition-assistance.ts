'use server';
/**
 * @fileOverview An AI agent to assist users in learning about Lohri traditions.
 *
 * - getLohriTraditionInfo - A function that retrieves information about Lohri traditions.
 * - LohriTraditionInput - The input type for the getLohriTraditionInfo function.
 * - LohriTraditionOutput - The return type for the getLohriTraditionInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LohriTraditionInputSchema = z.object({
  query: z
    .string()
    .describe(
      'The user query about Lohri traditions, e.g., \'What is the significance of the bonfire?\''
    ),
});
export type LohriTraditionInput = z.infer<typeof LohriTraditionInputSchema>;

const LohriTraditionOutputSchema = z.object({
  traditionInfo: z
    .string()
    .describe('Detailed information about the requested Lohri tradition.'),
});
export type LohriTraditionOutput = z.infer<typeof LohriTraditionOutputSchema>;

export async function getLohriTraditionInfo(
  input: LohriTraditionInput
): Promise<LohriTraditionOutput> {
  return lohriTraditionAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'lohriTraditionPrompt',
  input: {schema: LohriTraditionInputSchema},
  output: {schema: LohriTraditionOutputSchema},
  prompt: `You are an expert on Indian culture, especially Lohri festival.

  The user is asking about Lohri traditions. Provide detailed information about the tradition based on the user's query.

  User Query: {{{query}}}`,
});

const lohriTraditionAssistanceFlow = ai.defineFlow(
  {
    name: 'lohriTraditionAssistanceFlow',
    inputSchema: LohriTraditionInputSchema,
    outputSchema: LohriTraditionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
