import {
  Component,
  inject,
  signal,
  computed,
  OnInit,
  OnDestroy,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AudioService } from '../../core/services/audio.service';
import { PoemStateService } from '../../core/services/poem-state.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent implements OnInit, OnDestroy {
  @ViewChild('audioEl') audioElRef!: ElementRef<HTMLAudioElement>;

  private readonly router = inject(Router);
  private readonly poemState = inject(PoemStateService);
  readonly audioService = inject(AudioService);

  visibleLines = signal<string[]>([]);
  allLinesVisible = signal(false);
  audioReady = signal(false);
  isMuted = signal(false);
  volume = signal(0.5);

  private lineTimers: ReturnType<typeof setTimeout>[] = [];

  readonly poem = this.poemState.poem;
  readonly audioJob = computed(() => this.audioService.job());

  ngOnInit(): void {
    const poem = this.poemState.poem();
    if (!poem) {
      this.router.navigate(['/']);
      return;
    }
    this.scheduleLineReveal(poem.lines);
  }

  private scheduleLineReveal(lines: string[]): void {
    lines.forEach((_, i) => {
      const t = setTimeout(() => {
        this.visibleLines.update((prev) => [...prev, lines[i]]);
        if (i === lines.length - 1) {
          setTimeout(() => this.allLinesVisible.set(true), 600);
        }
      }, 1200 + i * 1800);
      this.lineTimers.push(t);
    });
  }

  onAudioCanPlay(): void {
    this.audioReady.set(true);
    const el = this.audioElRef?.nativeElement;
    if (el) {
      el.volume = this.volume();
      el.play().catch(() => {});
    }
  }

  toggleMute(): void {
    const el = this.audioElRef?.nativeElement;
    if (!el) return;
    this.isMuted.update((v) => !v);
    el.muted = this.isMuted();
  }

  setVolume(event: Event): void {
    const val = parseFloat((event.target as HTMLInputElement).value);
    this.volume.set(val);
    const el = this.audioElRef?.nativeElement;
    if (el) el.volume = val;
  }

  getAudioSrc(): string | null {
    const job = this.audioJob();
    if (job?.status === 'ready' && job.audio_url) {
      return this.audioService.buildAudioUrl(job.audio_url);
    }
    return null;
  }

  goBack(): void {
    this.poemState.clear();
    this.router.navigate(['/']);
  }

  ngOnDestroy(): void {
    this.lineTimers.forEach(clearTimeout);
    this.audioService.destroy();
  }
}
