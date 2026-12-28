import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { retry, throwError, timer } from 'rxjs';

// 503 means: too busy now. Wait 1, 2, 4 seconds and a little more.
const waitLonger = (error: HttpErrorResponse, tries: number) =>
  error.status === 503
    ? timer((2 ** (tries - 1) + Math.random()) * 1000)
    : throwError(() => error);

@Component({
  selector: 'app-hello',
  template: `
    <button (click)="load()">Say hello</button>
    <p>{{ message() }}</p>
  `,
})
export class HelloComponent {
  private http = inject(HttpClient);
  message = signal('');

  load() {
    this.http
      .get('/api/hello', { responseType: 'text' })
      .pipe(retry({ count: 3, delay: waitLonger }))
      .subscribe({
        next: (text) => this.message.set(text),
        error: () => this.message.set('Please try again in a minute.'),
      });
  }
}
