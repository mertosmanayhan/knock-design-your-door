import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PoemRequest, PoemResponse } from '../models/poem.model';

@Injectable({ providedIn: 'root' })
export class PoemService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8000/api/poem';

  generate(userText: string): Observable<PoemResponse> {
    const body: PoemRequest = { user_text: userText };
    return this.http.post<PoemResponse>(this.baseUrl, body);
  }
}
