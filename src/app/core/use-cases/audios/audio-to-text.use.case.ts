import { environment } from '../../../../environments/environment';
import { AudioToTextResponse } from '../../../interfaces';

export const audioToTextUseCase = async (audioFile: File, prompt?: string) => {
  try {
    const formData = new FormData();
    formData.append('file', audioFile);
    if (prompt) {
      formData.append('prompt', prompt);
    }

    const response = await fetch(`${environment.backendApi}/audio-to-text`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    return data as AudioToTextResponse;
  } catch (error) {
    console.error('Error in audioToTextUseCase:', error);
    return null;
  }
};
