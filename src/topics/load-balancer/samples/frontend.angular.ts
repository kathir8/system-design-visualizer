import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { retry } from 'rxjs';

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
    // One address only, never a server's own address.
    this.http
      .get('/api/hello', { responseType: 'text' })
      // If one server just stopped, ask one more time.
      .pipe(retry(1))
      .subscribe({
        next: (text) => this.message.set(text),
        error: () => this.message.set('Please try again later'),
      });
  }
}
