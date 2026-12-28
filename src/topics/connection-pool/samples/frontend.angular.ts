import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { retry, throwError, timer } from 'rxjs';

// 503 means: no connection was free in time. The server says how long to wait.
const waitForServer = (error: HttpErrorResponse) => {
  if (error.status !== 503) return throwError(() => error);
  const seconds = Number(error.headers.get('Retry-After')) || 2;
  return timer((seconds + Math.random()) * 1000);
};

@Component({
  selector: 'app-bangles',
  template: `
    <button (click)="load()">Show bangles</button>
    <p>{{ message() }}</p>
  `,
})
export class BanglesComponent {
  private http = inject(HttpClient);
  message = signal('');

  load() {
    this.http
      .get<{ name: string }[]>('/api/bangles')
      .pipe(retry({ count: 2, delay: waitForServer }))
      .subscribe({
        next: (bangles) => this.message.set(bangles.map((b) => b.name).join(', ')),
        error: () => this.message.set('Please try again in a minute.'),
      });
  }
}
