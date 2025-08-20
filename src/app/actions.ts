"use server";

import { z } from "zod";
import { personalizedGameRecommendations } from "@/ai/flows/personalized-game-recommendations";

const schema = z.object({
  playingHistory: z.string().min(10, { message: "Please tell us about at least one game you've enjoyed." }),
  preferences: z.string().min(10, { message: "Please describe your preferences in a bit more detail." }),
});

export async function getRecommendations(
  prevState: any,
  formData: FormData
) {
  const validatedFields = schema.safeParse({
    playingHistory: formData.get("playingHistory"),
    preferences: formData.get("preferences"),
  });

  if (!validatedFields.success) {
    return {
      recommendations: null,
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await personalizedGameRecommendations(validatedFields.data);
    return {
      recommendations: result.recommendedGames,
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      recommendations: null,
      error: "Our AI is taking a break. Please try again later.",
    };
  }
}
