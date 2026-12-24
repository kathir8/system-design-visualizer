import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-order',
  template: `
    <button (click)="order()">Order a dosa</button>
    <p>{{ message() }}</p>
  `,
})
export class OrderComponent {
  private http = inject(HttpClient);
  message = signal('');

  order() {
    // The request goes to the server.
    this.http
      .post<{ message: string }>('/api/orders', { dish: 'dosa', price: 60 })
      .subscribe({
        // The response came back.
        next: (answer) => this.message.set(answer.message),
        // The server said no, or it did not answer.
        error: (problem: HttpErrorResponse) =>
          this.message.set(problem.error?.message ?? 'The server did not answer'),
      });
  }
}
