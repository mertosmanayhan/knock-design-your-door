import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { interval, Subscription } from 'rxjs';
import { switchMap, takeWhile } from 'rxjs/operators';
import { AudioJob } from '../models/job.model';

@Injectable({ providedIn: 'root' })
export class AudioService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8000/api/audio';

  readonly job = signal<AudioJob | null>(null);

  private pollSub?: Subscription;

  startProcessing(): void {
    this.http
      .post<AudioJob>(`${this.baseUrl}/process`, {})
      .subscribe((job) => {
        this.job.set(job);
        this.pollStatus(job.job_id);
      });
  }

  private pollStatus(jobId: string): void {
    this.pollSub?.unsubscribe();

    this.pollSub = interval(3000)
      .pipe(
        switchMap(() =>
          this.http.get<AudioJob>(`${this.baseUrl}/status/${jobId}`)
        ),
        takeWhile(
          (j) => j.status === 'pending' || j.status === 'processing',
          true
        )
      )
      .subscribe((j) => this.job.set(j));
  }

  buildAudioUrl(path: string): string {
    return `http://localhost:8000${path}`;
  }

  destroy(): void {
    this.pollSub?.unsubscribe();
  }
}
