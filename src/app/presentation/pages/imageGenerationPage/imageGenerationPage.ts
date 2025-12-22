import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ChatMessage, MyMessage, TextMessageBox, TypingLoader } from '../../components';
import { ImageGenerationResponse, Message } from '../../../interfaces';
import { OpenAiService } from '../../services/OpenAiService';

@Component({
  selector: 'app-image-generation-page',
  imports: [CommonModule, ChatMessage, MyMessage, TypingLoader, TextMessageBox],
  templateUrl: './imageGenerationPage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ImageGenerationPage {
  public messages = signal<Message[]>([]);
  public isLoading = signal(false);
  public openAiService = inject(OpenAiService);

  handleMessage(prompt: string) {
    this.isLoading.set(true);
    this.messages.update((prev) => [...prev, { isGpt: false, text: prompt }]);

    this.openAiService.imageGeneration(prompt).subscribe((resp) => this.handleResponse(resp));
  }

  handleResponse(resp: ImageGenerationResponse | null) {
    this.isLoading.set(false);
    if (!resp) return;

    this.messages.update((prev) => [
      ...prev,
      {
        isGpt: true,
        text: resp.revised_prompt,
        imageInfo: {
          url: resp.imageUrl,
          alt: resp.openAIUrl,
        },
      },
    ]);
  }
}
