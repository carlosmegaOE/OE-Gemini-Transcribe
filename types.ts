export enum LoadingState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface TranscriptionResult {
  text: string;
  sourceType: 'url' | 'file';
  sourceName: string;
}

export interface GroundingSource {
  uri: string;
  title: string;
}
