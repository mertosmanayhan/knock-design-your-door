import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PoemService } from '../../core/services/poem.service';
import { AudioService } from '../../core/services/audio.service';
import { PoemStateService } from '../../core/services/poem-state.service';

@Component({
  selector: 'app-door',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './door.component.html',
  styleUrl: './door.component.scss',
})
export class DoorComponent {
  private readonly router = inject(Router);
  private readonly poemService = inject(PoemService);
  private readonly audioService = inject(AudioService);
  private readonly poemState = inject(PoemStateService);

  userText = signal('');
  isLoading = signal(false);
  errorMsg = signal('');

  charCount = computed(() => this.userText().length);
  canSubmit = computed(() => this.charCount() >= 10 && !this.isLoading());

  onTextChange(value: string): void {
    if (value.length <= 500) {
      this.userText.set(value);
    }
  }

  knock(): void {
    if (!this.canSubmit()) return;
    this.isLoading.set(true);
    this.errorMsg.set('');

    this.audioService.startProcessing();

    this.poemService.generate(this.userText()).subscribe({
      next: (response) => {
        this.poemState.set(response);
        this.router.navigate(['/experience']);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMsg.set('The door did not open. Check your connection and try again.');
        console.error(err);
      },
    });
  }
}
