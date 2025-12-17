import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  ChatMessage,
  MyMessage,
  TextMessageBoxFile,
  TextMessageEvent,
  TypingLoader,
} from '../../components';
import { OpenAiService } from '../../services/OpenAiService';
import { AudioToTextResponse, Message } from '../../../interfaces';

@Component({
  selector: 'app-audio-to-text-page',
  imports: [CommonModule, ChatMessage, MyMessage, TypingLoader, TextMessageBoxFile],
  standalone: true,
  templateUrl: './audioToTextPage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class AudioToTextPage {
  public messages = signal<Message[]>([]);
  public isLoading = signal(false);
  public openAiService = inject(OpenAiService);

  handleMessage(prompt: string) {
    console.log({ prompt });
  }

  handleMessageWithFile({ prompt, file }: TextMessageEvent) {
    const text = prompt ?? file.name ?? 'Traduce el audio';
    this.isLoading.set(true);

    this.messages.update((prev) => [...prev, { isGpt: false, text }]);

    this.openAiService.audioToText(file, text).subscribe((resp) => this.handleResponse(resp));
  }

  handleResponse(resp: AudioToTextResponse | null) {
    this.isLoading.set(false);
    console.log('Audio to Text Response:', resp);
    if (!resp) return;

    const text = `## Transcripción:
__Duración:__ ${Math.round(resp.duration)} segundos.

## El texto es:
${resp.text}
    `;

    this.messages.update((prev) => [...prev, { isGpt: true, text: text }]);

    for (const segment of resp.segments) {
      const segmentMessage = `
__De ${Math.round(segment.start)} a ${Math.round(segment.end)} segundos.__
${segment.text}
      `;

      this.messages.update((prev) => [...prev, { isGpt: true, text: segmentMessage }]);
    }
  }
}
