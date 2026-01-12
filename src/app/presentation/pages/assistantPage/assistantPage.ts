import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ChatMessage, MyMessage, TextMessageBox, TypingLoader } from '../../components';
import { OpenAiService } from '../../services/OpenAiService';
import { Message } from '../../../interfaces';

@Component({
  selector: 'app-assistant-page',
  imports: [CommonModule, ChatMessage, MyMessage, TypingLoader, TextMessageBox],
  standalone: true,
  templateUrl: './assistantPage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class AssistantPage implements OnInit {
  public messages = signal<Message[]>([]);
  public isLoading = signal(false);
  public openAiService = inject(OpenAiService);
  public threadId = signal<string | undefined>(undefined);

  ngOnInit(): void {
    this.openAiService.createThread().subscribe((id) => {
      this.threadId.set(id);
    });
  }

  handleMessage(question: string) {
    this.isLoading.set(true);
    this.messages.update((prev) => [...prev, { text: question, isGpt: false }]);

    this.openAiService.postQuestion(this.threadId()!, question).subscribe((replies) => {
      this.isLoading.set(false);

      for (const reply of replies) {
        for (const message of reply.content) {
          this.messages.update((prev) => [
            ...prev,
            {
              text: message,
              isGpt: reply.role === 'assistant',
            },
          ]);
        }
      }
    });
  }
}
