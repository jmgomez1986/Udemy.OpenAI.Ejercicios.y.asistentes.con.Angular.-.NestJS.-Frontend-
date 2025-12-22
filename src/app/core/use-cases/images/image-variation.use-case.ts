import { environment } from '../../../../environments/environment';
import { ImageVariationResponse } from '../../../interfaces';

export const imageVariationUseCase = async (
  originalImage: string
): Promise<ImageVariationResponse | null> => {
  try {
    const response = await fetch(`${environment.backendApi}/image-variation`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ baseImage: originalImage }),
    });

    const data = (await response.json()) as ImageVariationResponse;

    return data;
  } catch (error) {
    console.error('Error in ImageVariationUseCase:', error);
    return null;
  }
};
