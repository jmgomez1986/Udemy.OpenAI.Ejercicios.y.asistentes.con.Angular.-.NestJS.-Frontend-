import { environment } from '../../../../environments/environment';
import { TextToAudioResponse } from '../../../interfaces';

export const textToAudioUseCase = async (
  prompt: string,
  voice: string
): Promise<TextToAudioResponse> => {
  try {
    const resp = await fetch(`${environment.backendApi}/text-to-audio`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, voice }),
    });

    if (!resp.ok) throw new Error('No se pudo generar el audio.');
    const audioFile = await resp.blob();
    const audioUrl = URL.createObjectURL(audioFile);
    return {
      ok: true,
      message: prompt,
      audioUrl: audioUrl,
    };
  } catch (error) {
    console.log(error);
    return {
      ok: false,
      message: prompt,
      audioUrl: 'No se pudo generar el audio.',
    };
  }
};
