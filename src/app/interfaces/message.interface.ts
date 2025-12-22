import { ImageInfo } from './images';

export interface Message {
  text: string;
  isGpt: boolean;
  info?: {
    userScore: number;
    errors: string[];
    message: string;
  };
  audioUrl?: string;
  imageInfo?: ImageInfo;
}
