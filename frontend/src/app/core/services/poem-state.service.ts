import { Injectable, signal } from '@angular/core';
import { PoemResponse } from '../models/poem.model';

@Injectable({ providedIn: 'root' })
export class PoemStateService {
  readonly poem = signal<PoemResponse | null>(null);

  set(poem: PoemResponse): void {
    this.poem.set(poem);
  }

  clear(): void {
    this.poem.set(null);
  }
}
