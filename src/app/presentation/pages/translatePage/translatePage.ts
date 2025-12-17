import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  ChatMessage,
  MyMessage,
  TypingLoader,
  TextMessageBoxSelect,
  TextMessageBoxEvent,
} from '../../components';
import { OpenAiService } from '../../services/OpenAiService';
import { Languages, Message } from '../../../interfaces';

@Component({
  selector: 'app-translate-page',
  imports: [CommonModule, ChatMessage, MyMessage, TypingLoader, TextMessageBoxSelect],
  templateUrl: './translatePage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TranslatePage {
  public messages = signal<Message[]>([]);
  public isLoading = signal(false);
  public openAiService = inject(OpenAiService);

  public languages = signal<Languages[]>([
    { id: 'alemán', text: 'Alemán' },
    { id: 'árabe', text: 'Árabe' },
    { id: 'bengalí', text: 'Bengalí' },
    { id: 'francés', text: 'Francés' },
    { id: 'hindi', text: 'Hindi' },
    { id: 'inglés', text: 'Inglés' },
    { id: 'japonés', text: 'Japonés' },
    { id: 'mandarín', text: 'Mandarín' },
    { id: 'portugués', text: 'Portugués' },
    { id: 'ruso', text: 'Ruso' },
  ]);

  handleMessageWithSelect({ prompt, selectedOption }: TextMessageBoxEvent) {
    const message = `Traduce a ${selectedOption}: ${prompt}`;

    this.isLoading.set(true);
    this.messages.update((prev) => [...prev, { text: message, isGpt: false }]);

    this.openAiService.translateText(prompt, selectedOption).subscribe(({ message }) => {
      this.isLoading.set(false);

      this.messages.update((prev) => [
        ...prev,
        {
          isGpt: true,
          text: message,
        },
      ]);
    });
  }
}
