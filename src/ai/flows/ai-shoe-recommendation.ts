'use server';

/**
 * @fileOverview Provides AI-driven shoe recommendations based on a given shoe product.
 *
 * - aiShoeRecommendation - A function that takes a shoe description and returns a list of similar shoe recommendations.
 * - AiShoeRecommendationInput - The input type for the aiShoeRecommendation function.
 * - AiShoeRecommendationOutput - The output type for the aiShoeRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiShoeRecommendationInputSchema = z.object({
  shoeDescription: z.string().describe('The description of the shoe for which recommendations are sought.'),
});
export type AiShoeRecommendationInput = z.infer<typeof AiShoeRecommendationInputSchema>;

const AiShoeRecommendationOutputSchema = z.object({
  recommendations: z.array(
    z.string().describe('A list of recommended shoes similar to the input shoe description.')
  ).describe('A list of recommended shoes.')
});
export type AiShoeRecommendationOutput = z.infer<typeof AiShoeRecommendationOutputSchema>;

export async function aiShoeRecommendation(input: AiShoeRecommendationInput): Promise<AiShoeRecommendationOutput> {
  return aiShoeRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiShoeRecommendationPrompt',
  input: {schema: AiShoeRecommendationInputSchema},
  output: {schema: AiShoeRecommendationOutputSchema},
  prompt: `You are a shoe expert. Based on the following shoe description, recommend similar shoes:

Shoe Description: {{{shoeDescription}}}

Return a list of shoes that are similar to the description. Do not include the original shoe in the list.
`,
});

const aiShoeRecommendationFlow = ai.defineFlow(
  {
    name: 'aiShoeRecommendationFlow',
    inputSchema: AiShoeRecommendationInputSchema,
    outputSchema: AiShoeRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
