import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

// This service gives you a ready-made backend. The key may be seen by everyone.
const ORDERS = 'https://your-project.supabase.co/rest/v1/orders';
const KEY = 'sb_publishable_your-key';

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
    this.http.post(ORDERS, { model: 'Boots', size }, { headers: { apikey: KEY } }).subscribe({
      next: () => this.message.set('Your order is in'),
      // Status 0 means that no answer came at all.
      error: (e: HttpErrorResponse) => this.message.set(e.status === 0 ? 'Try again later' : 'This order is not possible'),
    });
  }
}
