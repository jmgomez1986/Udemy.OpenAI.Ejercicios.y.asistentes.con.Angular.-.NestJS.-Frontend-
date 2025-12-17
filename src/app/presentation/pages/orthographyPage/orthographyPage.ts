import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ChatMessage } from '../../components/chat-bubbles/chatMessage/chatMessage';
import { MyMessage } from '../../components/chat-bubbles/myMessage/myMessage';
import { TypingLoader, TextMessageBox, GptMessageOrthography } from '../../components';
import { Message } from '../../../interfaces';
import { OpenAiService } from '../../services/OpenAiService';

@Component({
  selector: 'app-orthography-page',
  imports: [
    CommonModule,
    ChatMessage,
    MyMessage,
    GptMessageOrthography,
    TypingLoader,
    TextMessageBox,
  ],
  templateUrl: './orthographyPage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class OrthographyPage {
  public messages = signal<Message[]>([]);
  public isLoading = signal(false);
  public openAiService = inject(OpenAiService);

  handleMessage(prompt: string) {
    console.log({ prompt });

    this.isLoading.set(true);
    this.messages.update((message) => [...message, { text: prompt, isGpt: false }]);

    this.openAiService.checkOrthography(prompt).subscribe((resp) => {
      this.isLoading.set(false);

      this.messages.update((prev) => [
        ...prev,
        {
          isGpt: true,
          text: resp.message,
          info: resp,
        },
      ]);
    });
  }
}
