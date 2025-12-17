import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  ChatMessage,
  MyMessage,
  TypingLoader,
  TextMessageBoxSelect,
  TextMessageBoxFile,
  TextMessageBox,
  // TextMessageBoxEvent,
  // TextMessageEvent,
} from '../../presentation/components';
import { OpenAiService } from '../../presentation/services/OpenAiService';
import { Message } from '../../interfaces';

@Component({
  selector: 'app-chat-template',
  imports: [
    CommonModule,
    ChatMessage,
    MyMessage,
    TypingLoader,
    // TextMessageBoxSelect,
    // TextMessageBoxFile,
    TextMessageBox,
  ],
  templateUrl: './chatTemplate.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatTemplate {
  public messages = signal<Message[]>([]);
  public isLoading = signal(false);
  public openAiService = inject(OpenAiService);

  handleMessage(prompt: string) {
    console.log({ prompt });
  }

  // handleMessageWithFile({ prompt, file }: TextMessageEvent) {
  //   console.log({ prompt, file });
  // }

  // handleMessageWithSelect(event: TextMessageBoxEvent) {
  //   console.log(event);
  // }
}
