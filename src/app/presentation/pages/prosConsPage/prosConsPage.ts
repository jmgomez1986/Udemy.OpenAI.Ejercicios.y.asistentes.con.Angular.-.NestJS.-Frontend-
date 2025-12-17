import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ChatMessage, MyMessage, TypingLoader, TextMessageBox } from '../../components';
import { OpenAiService } from '../../services/OpenAiService';
import { Message } from '../../../interfaces';

@Component({
  selector: 'app-pros-cons-page',
  imports: [CommonModule, ChatMessage, MyMessage, TypingLoader, TextMessageBox],
  templateUrl: './prosConsPage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ProsConsPage {
  public messages = signal<Message[]>([]);
  public isLoading = signal(false);
  public openAiService = inject(OpenAiService);

  handleMessage(prompt: string) {
    this.messages.update((prev) => [
      ...prev,
      {
        isGpt: false,
        text: prompt,
      },
    ]);

    this.isLoading.set(true);

    this.openAiService.prosConsDiscusser(prompt).subscribe((resp) => {
      this.isLoading.set(false);
      this.messages.update((prev) => [
        ...prev,
        {
          isGpt: true,
          text: resp.content,
        },
      ]);
    });
  }
}
