'use server';

/**
 * @fileOverview An AI agent for generating game descriptions.
 *
 * - generateGameDescription - A function that generates game descriptions based on game titles and genres.
 * - GenerateGameDescriptionInput - The input type for the generateGameDescription function.
 * - GenerateGameDescriptionOutput - The return type for the generateGameDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateGameDescriptionInputSchema = z.object({
  gameTitle: z.string().describe('The title of the game.'),
  gameGenre: z.string().describe('The genre of the game (e.g., puzzle, action, strategy).'),
});
export type GenerateGameDescriptionInput = z.infer<typeof GenerateGameDescriptionInputSchema>;

const GenerateGameDescriptionOutputSchema = z.object({
  gameDescription: z.string().describe('A detailed and engaging description of the game.'),
});
export type GenerateGameDescriptionOutput = z.infer<typeof GenerateGameDescriptionOutputSchema>;

export async function generateGameDescription(input: GenerateGameDescriptionInput): Promise<GenerateGameDescriptionOutput> {
  return generateGameDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateGameDescriptionPrompt',
  input: {schema: GenerateGameDescriptionInputSchema},
  output: {schema: GenerateGameDescriptionOutputSchema},
  prompt: `You are an expert game description writer. Given the title and genre of a game, you will generate a detailed and engaging description.

Game Title: {{{gameTitle}}}
Game Genre: {{{gameGenre}}}

Description:`, // Removed erroneous 'description' field.
});

const generateGameDescriptionFlow = ai.defineFlow(
  {
    name: 'generateGameDescriptionFlow',
    inputSchema: GenerateGameDescriptionInputSchema,
    outputSchema: GenerateGameDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
