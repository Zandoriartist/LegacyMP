// 'use server'
'use server';

/**
 * @fileOverview Provides a Genkit flow for optimizing images using AI before minting NFTs.
 *
 * - optimizeImage - Asynchronously optimizes a given image using AI to meet marketplace quality standards.
 * - OptimizeImageInput - The input type for the optimizeImage function, requiring an image data URI.
 * - OptimizeImageOutput - The return type for the optimizeImage function, providing the optimized image data URI.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const OptimizeImageInputSchema = z.object({
  imageUri: z
    .string()
    .describe(
      'The image data URI to optimize, must include MIME type and be Base64 encoded (data:<mimetype>;base64,<data>).'
    ),
});
export type OptimizeImageInput = z.infer<typeof OptimizeImageInputSchema>;

const OptimizeImageOutputSchema = z.object({
  optimizedImageUri: z.string().describe('The optimized image data URI.'),
});
export type OptimizeImageOutput = z.infer<typeof OptimizeImageOutputSchema>;

export async function optimizeImage(input: OptimizeImageInput): Promise<OptimizeImageOutput> {
  return optimizeImageFlow(input);
}

const optimizeImagePrompt = ai.definePrompt({
  name: 'optimizeImagePrompt',
  input: { schema: OptimizeImageInputSchema },
  output: { schema: OptimizeImageOutputSchema },
  prompt: `You are an AI-powered image optimizer for an NFT marketplace. Optimize the given image to meet marketplace quality standards, enhance its visual appeal, and ensure it is suitable for minting as an NFT.

Input Image: {{media url=imageUri}}

Ensure the optimized image maintains its original artistic intent while adhering to the following criteria:
- Resolution: Optimize for common NFT display sizes without significant quality loss.
- Compression: Reduce file size where possible without removing details.
- Format: Ensure the image is in a web-friendly format suitable for NFTs.

Provide the optimized image as a data URI.

Optimized Image:`, // Ensure the response is a data URI
});

const optimizeImageFlow = ai.defineFlow(
  {
    name: 'optimizeImageFlow',
    inputSchema: OptimizeImageInputSchema,
    outputSchema: OptimizeImageOutputSchema,
  },
  async input => {
    const { media } = await ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: `Optimize this image to be high resolution and visually appealing: ${input.imageUri}`
    });

    return {
      optimizedImageUri: media.url!,
    };
  }
);
