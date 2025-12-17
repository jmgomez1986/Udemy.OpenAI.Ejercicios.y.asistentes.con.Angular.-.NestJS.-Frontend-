import { environment } from '../../../../environments/environment';

// export const prosConsStreamUseCase = async (prompt: string) => {
//   try {
//     const resp = await fetch(`${environment.backendApi}/pros-cons-discusser-stream`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({ prompt }),
//     });

//     if (!resp.ok) throw new Error('No se pudo realizar la comparación');

//     const reader = resp.body?.getReader();

//     if (!reader) {
//       console.log('No reader found');
//       throw new Error('No se pudo generar el reader');
//     }

//     const decoder = new TextDecoder('utf-8');

//     let text = '';

//     while (true) {
//       const { value, done } = await reader.read();
//       if (done) break;
//       const decodedChunk = decoder.decode(value, { stream: true });
//       text += decodedChunk;
//       console.log(text);
//     }

//     return null;
//   } catch (error) {
//     console.log(error);
//     // throw new Error('No se pudo realizar la comparación')
//     return null;
//   }
// };

// Uso de funcion generadora
export async function* prosConsStreamUseCase(prompt: string, abortSignal: AbortSignal) {
  try {
    const resp = await fetch(`${environment.backendApi}/pros-cons-discusser-stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
      signal: abortSignal,
    });

    if (!resp.ok) throw new Error('No se pudo realizar la comparación');

    const reader = resp.body?.getReader();

    if (!reader) {
      console.log('No reader found');
      throw new Error('No se pudo generar el reader');
    }

    const decoder = new TextDecoder('utf-8');

    let text = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      const decodedChunk = decoder.decode(value, { stream: true });
      text += decodedChunk;
      yield text;
    }

    return text;
  } catch (error) {
    console.log(error);
    // throw new Error('No se pudo realizar la comparación')
    return null;
  }
}
