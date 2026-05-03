export type JobStatus = 'pending' | 'processing' | 'ready' | 'error';

export interface AudioJob {
  job_id: string;
  status: JobStatus;
  audio_url?: string;
  error?: string;
}
