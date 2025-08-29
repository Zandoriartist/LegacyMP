'use server';

import { optimizeImage } from '@/ai/flows/optimize-image-before-minting';
import { z } from 'zod';

const schema = z.object({
  imageUri: z.string().min(1, { message: 'Image is required' }),
});

export type OptimizeActionState = {
  optimizedImageUri?: string;
  error?: string;
  message?: string;
};

export async function handleOptimizeImage(
  prevState: OptimizeActionState,
  formData: FormData
): Promise<OptimizeActionState> {
  const validatedFields = schema.safeParse({
    imageUri: formData.get('imageUri'),
  });

  if (!validatedFields.success) {
    return {
      error: 'Invalid input for image optimization.',
    };
  }

  try {
    const result = await optimizeImage({ imageUri: validatedFields.data.imageUri });
    if (result.optimizedImageUri) {
      return {
        optimizedImageUri: result.optimizedImageUri,
        message: 'Image optimized successfully!',
      };
    }
    return { error: 'Failed to optimize image.' };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred during optimization.' };
  }
}
