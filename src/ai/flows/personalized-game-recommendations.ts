'use server';

/**
 * @fileOverview A personalized game recommendation AI agent.
 *
 * - personalizedGameRecommendations - A function that handles the game recommendation process.
 * - PersonalizedGameRecommendationsInput - The input type for the personalizedGameRecommendations function.
 * - PersonalizedGameRecommendationsOutput - The return type for the personalizedGameRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedGameRecommendationsInputSchema = z.object({
  playingHistory: z
    .string()
    .describe('The user play history with game titles.'),
  preferences: z.string().describe('The user game preferences.'),
});
export type PersonalizedGameRecommendationsInput = z.infer<
  typeof PersonalizedGameRecommendationsInputSchema
>;

const PersonalizedGameRecommendationsOutputSchema = z.object({
  recommendedGames: z
    .string()
    .describe('A list of game titles that the user might enjoy.'),
});
export type PersonalizedGameRecommendationsOutput = z.infer<
  typeof PersonalizedGameRecommendationsOutputSchema
>;

export async function personalizedGameRecommendations(
  input: PersonalizedGameRecommendationsInput
): Promise<PersonalizedGameRecommendationsOutput> {
  return personalizedGameRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedGameRecommendationsPrompt',
  input: {schema: PersonalizedGameRecommendationsInputSchema},
  output: {schema: PersonalizedGameRecommendationsOutputSchema},
  prompt: `You are a game expert specializing in recommending games based on user history and preferences.

  Based on the provided playing history and preferences, recommend a list of games that the user might enjoy.

  User Play History: {{{playingHistory}}}
  User Preferences: {{{preferences}}}

  Please provide a list of game titles.`,
});

const personalizedGameRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedGameRecommendationsFlow',
    inputSchema: PersonalizedGameRecommendationsInputSchema,
    outputSchema: PersonalizedGameRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
