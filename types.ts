export interface ImageFile {
  file: File;
  previewUrl: string;
  base64: string;
}

export enum Gender {
  Male = 'Male',
  Female = 'Female',
  Other = 'Other'
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  resultImage: string | null;
}
