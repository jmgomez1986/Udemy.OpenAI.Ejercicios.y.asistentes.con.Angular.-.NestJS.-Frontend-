import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Message, Voices } from '../../../interfaces';
import {
  ChatMessage,
  MyMessage,
  TypingLoader,
  TextMessageBoxSelect,
  TextMessageBoxEvent,
} from '../../components';
import { OpenAiService } from '../../services/OpenAiService';

@Component({
  selector: 'app-text-to-audio-page',
  imports: [CommonModule, ChatMessage, MyMessage, TypingLoader, TextMessageBoxSelect],
  templateUrl: './textToAudioPage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TextToAudioPage {
  public messages = signal<Message[]>([]);
  public isLoading = signal(false);
  public openAiService = inject(OpenAiService);
  public voices = signal<Voices[]>([
    { id: 'nova', text: 'Nova' },
    { id: 'alloy', text: 'Alloy' },
    { id: 'echo', text: 'Echo' },
    { id: 'fable', text: 'Fable' },
    { id: 'onyx', text: 'Onyx' },
    { id: 'shimmer', text: 'Shimmer' },
  ]);

  handleMessage(prompt: string) {
    console.log({ prompt });
  }

  handleMessageWithSelect({ prompt, selectedOption }: TextMessageBoxEvent) {
    const message = `Voz: ${selectedOption} / Texto: ${prompt}`;

    this.isLoading.set(true);
    this.messages.update((prev) => [...prev, { text: message, isGpt: false }]);

    this.openAiService.textToAdio(prompt, selectedOption).subscribe({
      next: ({ message, audioUrl }) => {
        this.isLoading.set(false);

        this.messages.update((prev) => [...prev, { text: message, isGpt: true, audioUrl }]);
      },
      error: (err) => {
        console.log(err);
        this.isLoading.set(false);
      },
    });
  }
}
