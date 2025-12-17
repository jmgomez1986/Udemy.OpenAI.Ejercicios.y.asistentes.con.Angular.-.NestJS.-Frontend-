import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { OpenAiService } from '../../services/OpenAiService';
import { ChatMessage, MyMessage, TypingLoader, TextMessageBox } from '../../components';
import { Message } from '../../../interfaces/message.interface';

@Component({
  selector: 'app-pros-cons-stream-page',
  imports: [CommonModule, ChatMessage, MyMessage, TypingLoader, TextMessageBox],
  templateUrl: './prosConsStreamPage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ProsConsStreamPage {
  public messages = signal<Message[]>([]);
  public isLoading = signal(false);
  public abortSignal = new AbortController();
  public openAiService = inject(OpenAiService);

  async handleMessage(prompt: string) {
    this.abortSignal.abort();
    this.abortSignal = new AbortController();

    this.messages.update((prev) => [
      ...prev,
      {
        isGpt: false,
        text: prompt,
      },
      {
        isGpt: true,
        text: '...',
      },
    ]);

    this.isLoading.set(true);
    const stream = this.openAiService.prosConsStreamDiscusser(prompt, this.abortSignal.signal);
    this.isLoading.set(false);

    for await (const text of stream) {
      this.handleStreamResponse(text);
    }
  }

  handleStreamResponse(message: string) {
    this.messages().pop();
    const messages = this.messages();

    this.messages.set([...messages, { isGpt: true, text: message }]);
  }
}
