// src/ai/flows/ai-recommend-shows.ts
'use server';

/**
 * @fileOverview AI-powered show recommendation flow based on user viewing history and preferences.
 *
 * - recommendShows - A function that recommends shows based on user preferences.
 * - RecommendShowsInput - The input type for the recommendShows function.
 * - RecommendShowsOutput - The return type for the recommendShows function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendShowsInputSchema = z.object({
  viewingHistory: z
    .array(z.string())
    .describe('List of show titles the user has watched.'),
  preferences: z
    .string()
    .optional()
    .describe('User preferences for shows (e.g., genre, themes).'),
  numberOfRecommendations: z
    .number()
    .default(3)
    .describe('The number of show recommendations to return.'),
});
export type RecommendShowsInput = z.infer<typeof RecommendShowsInputSchema>;

const RecommendShowsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('List of recommended show titles.'),
});
export type RecommendShowsOutput = z.infer<typeof RecommendShowsOutputSchema>;

export async function recommendShows(input: RecommendShowsInput): Promise<RecommendShowsOutput> {
  return recommendShowsFlow(input);
}

const recommendShowsPrompt = ai.definePrompt({
  name: 'recommendShowsPrompt',
  input: {schema: RecommendShowsInputSchema},
  output: {schema: RecommendShowsOutputSchema},
  prompt: `You are an AI assistant specializing in recommending TV shows and anime.

Based on the user's viewing history and preferences, suggest {{numberOfRecommendations}} shows that they might enjoy.  Here is their viewing history: {{viewingHistory}}

Their preferences are: {{preferences}}

Return only the list of show titles. Do not include any intro or conclusion.

`,
});

const recommendShowsFlow = ai.defineFlow(
  {
    name: 'recommendShowsFlow',
    inputSchema: RecommendShowsInputSchema,
    outputSchema: RecommendShowsOutputSchema,
  },
  async input => {
    const {output} = await recommendShowsPrompt(input);
    return output!;
  }
);
