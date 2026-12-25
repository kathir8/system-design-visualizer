import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, Injectable, inject, signal } from '@angular/core';

// The same shape as one order in the database.
export interface Order { no: number; name: string; dress: string; size: number }

@Injectable({ providedIn: 'root' })
export class TailorApi {
  private http = inject(HttpClient);
  add(name: string, dress: string, size: number) { return this.http.post<{ no: number }>('/api/orders', { name, dress, size }); }
  of(name: string) { return this.http.get<Order[]>('/api/orders', { params: { name } }); }
}

@Component({
  selector: 'app-tailor',
  template: `
    <input #name placeholder="Name">
    <input #dress placeholder="Dress">
    <input #size type="number" placeholder="Size">
    <button (click)="add(name.value, dress.value, +size.value)">Give the order</button>
    <button (click)="show(name.value)">Show my orders</button>
    <p>{{ message() }}</p>
    <ul>
      @for (order of orders(); track order.no) {
        <li>{{ order.no }}: {{ order.dress }}, size {{ order.size }}</li>
      }
    </ul>
  `,
})
export class TailorComponent {
  private api = inject(TailorApi);
  orders = signal<Order[]>([]);
  message = signal('');

  private problem = (e: HttpErrorResponse) => this.message.set(e.error?.message ?? 'No answer');

  add(name: string, dress: string, size: number) {
    this.api.add(name, dress, size).subscribe({ next: ({ no }) => this.message.set(`Your number is ${no}`), error: this.problem });
  }
  show(name: string) {
    this.api.of(name).subscribe({ next: (list) => this.orders.set(list), error: this.problem });
  }
}
