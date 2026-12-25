import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-shoe',
  template: `
    @for (name of colours; track name) {
      <button (click)="colour.set(name)">{{ name }}</button>
    }
    <div class="shoe" [style.background]="colour()"></div>
    <input #size type="number" placeholder="Size">
    <button (click)="buy(+size.value)">Buy</button>
    <p>{{ message() }}</p>
  `,
})
export class ShoeComponent {
  private http = inject(HttpClient);
  colours = ['red', 'blue', 'green', 'black'];
  colour = signal('red'); // only on this screen, so the backend never hears of it
  message = signal('');

  buy(size: number) {
    if (!size) return this.message.set('Which size?');

    this.message.set('Please wait');
    this.http.post<{ no: number; price: number }>('/phone/orders', { model: 'Boots', size }).subscribe({
      next: ({ no, price }) => this.message.set(`Order ${no}: ${price} rupees`),
      error: (e: HttpErrorResponse) => this.message.set(e.error?.message ?? 'Try again later'),
    });
  }
}
