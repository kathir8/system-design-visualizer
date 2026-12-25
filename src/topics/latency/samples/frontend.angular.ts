import { HttpClient, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { forkJoin, tap } from 'rxjs';

const times = signal<number[]>([]);

// Every request of the app goes through here, so every request is measured.
// Turn it on once: provideHttpClient(withInterceptors([stopwatch]))
export const stopwatch: HttpInterceptorFn = (request, next) => {
  const start = performance.now();
  const stop = () => times.update((all) => [...all, performance.now() - start]);
  return next(request).pipe(tap({ complete: stop, error: stop }));
};

@Component({
  selector: 'app-iron',
  template: `
    <button (click)="send(1)">Send 1</button>
    <button (click)="send(40)">Send 40 together</button>
    <p>{{ message() }}</p>
  `,
})
export class IronComponent {
  private http = inject(HttpClient);
  message = signal('');

  send(count: number) {
    times.set([]);
    const start = performance.now();
    const requests = Array.from({ length: count }, () => this.http.post('/api/iron', null));

    forkJoin(requests).subscribe({
      next: () => {
        const seconds = (performance.now() - start) / 1000;
        const slowest = Math.max(...times());
        this.message.set(`${(count / seconds).toFixed(0)} in one second, slowest ${slowest.toFixed(0)} ms`);
      },
      error: (problem: HttpErrorResponse) => this.message.set(`The server says ${problem.status || 'nothing'}`),
    });
  }
}
