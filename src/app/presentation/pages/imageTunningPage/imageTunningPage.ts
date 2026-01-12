import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ChatMessage, MyMessage, TextMessageBox, TypingLoader } from '../../components';
import { ImageVariationResponse, Message } from '../../../interfaces';
import { OpenAiService } from '../../services/OpenAiService';
import { GptMessageEditableImageComponent } from '../../components/gptMessageEditableImage/gptMessageEditableImage';

@Component({
  selector: 'app-image-tunning-page',
  imports: [
    CommonModule,
    ChatMessage,
    GptMessageEditableImageComponent,
    MyMessage,
    TypingLoader,
    TextMessageBox,
  ],
  templateUrl: './imageTunningPage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ImageTunningPage {
  public messages = signal<Message[]>([
    // {
    //   isGpt: true,
    //   text: 'Dummy Image to Start',
    //   imageInfo: {
    //     url: 'http://localhost:3000/gpt/image-generation/1766424686457.png',
    //     alt: 'Dummy Image to Start',
    //   },
    // },
  ]);
  public isLoading = signal(false);
  public openAiService = inject(OpenAiService);
  public originalImage = signal<string | undefined>(undefined);
  public maksImage = signal<string | undefined>(undefined);

  handleMessage(prompt: string) {
    this.isLoading.set(true);
    this.messages.update((prev) => [...prev, { isGpt: false, text: prompt }]);

    this.openAiService
      .imageGeneration(prompt, this.originalImage(), this.maksImage())
      .subscribe((resp) => this.handleResponse(resp));
  }

  handleResponse(resp: ImageVariationResponse | null) {
    this.isLoading.set(false);
    if (!resp) return;

    this.messages.update((prev) => [
      ...prev,
      {
        isGpt: true,
        text: resp.revised_prompt,
        imageInfo: {
          url: resp.imageUrl,
          alt: resp.revised_prompt,
        },
      },
    ]);
  }

  generateVariation() {
    if (!this.originalImage()) return;

    this.isLoading.set(true);

    this.openAiService.imageVariation(this.originalImage()!).subscribe((resp) => {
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
    });
  }

  handleSelectedImage(newImage: string, originalImage: string) {
    this.originalImage.set(originalImage);
    this.maksImage.set(newImage);

    // console.log('New image: ', newImage);
    // console.log('Original image: ', originalImage);
  }
}
