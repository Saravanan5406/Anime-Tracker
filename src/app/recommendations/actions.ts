'use server';

import { recommendShows, RecommendShowsInput, RecommendShowsOutput } from '@/ai/flows/ai-recommend-shows';
import { z } from 'zod';

const FormSchema = z.object({
  preferences: z.string().min(10, {
    message: 'Please tell us a bit more about what you like.',
  }),
  count: z.coerce.number().min(1).max(10).default(5),
});

export type State = {
  message?: string | null;
  errors?: {
    preferences?: string[];
    count?: string[];
  };
  recommendations?: string[];
  submission?: {
    preferences: string;
    count: number;
  }
};

export async function getRecommendations(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    preferences: formData.get('preferences'),
    count: formData.get('count'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid form data. Please check your inputs.',
    };
  }
  
  const { preferences, count } = validatedFields.data;

  // Mock viewing history as per requirements
  const viewingHistory = ['Cyber-Odyssey', "The Dragon's Heir", 'Café by the Sea'];

  try {
    const aiInput: RecommendShowsInput = {
      viewingHistory,
      preferences,
      numberOfRecommendations: count,
    };
    
    const result: RecommendShowsOutput = await recommendShows(aiInput);

    return {
      message: 'Here are your recommendations!',
      recommendations: result.recommendations,
      submission: {
        preferences,
        count
      }
    };
  } catch (error) {
    console.error(error);
    return { message: 'Failed to get recommendations from AI. Please try again later.' };
  }
}
