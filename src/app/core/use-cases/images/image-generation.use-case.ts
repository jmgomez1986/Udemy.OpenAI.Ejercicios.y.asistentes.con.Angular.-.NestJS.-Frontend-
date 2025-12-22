import { environment } from '../../../../environments/environment';
import { ImageGenerationResponse } from '../../../interfaces';

export const imageGenerationUseCase = async (
  prompt: string,
  originalImage?: string,
  maskImage?: string
): Promise<ImageGenerationResponse | null> => {
  try {
    const response = await fetch(`${environment.backendApi}/image-generation`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt,
        originalImage,
        maskImage,
      }),
    });

    const data = (await response.json()) as ImageGenerationResponse;

    return data;
  } catch (error) {
    console.error('Error in ImageGenerationUseCase:', error);
    return null;
  }
};
