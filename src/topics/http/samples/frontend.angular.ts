import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

interface Order { no: number; rice?: number; sugar?: number }

@Component({
  selector: 'app-orders',
  template: `
    <button (click)="create()">New order</button>
    @if (order(); as o) {
      <p>Order {{ o.no }}: rice {{ o.rice }} kg, sugar {{ o.sugar }} kg</p>
      <button (click)="show(o)">Show</button>
      <button (click)="moreRice(o)">Rice 5 kg</button>
      <button (click)="writeAgain(o)">Write it again</button>
      <button (click)="cancel(o)">Cancel</button>
    }
    <p>{{ problem() }}</p>
  `,
})
export class OrdersComponent {
  private http = inject(HttpClient);
  order = signal<Order | null>(null);
  problem = signal('');

  // Every answer comes here, the good ones and the bad ones.
  private answer = {
    next: (order: Order | null) => { this.order.set(order); this.problem.set(''); },
    error: (e: HttpErrorResponse) => this.problem.set(`It went wrong: ${e.status}`),
  };

  create() { this.http.post<Order>('/api/orders', { rice: 2, sugar: 1 }).subscribe(this.answer); }
  show(o: Order) { this.http.get<Order>(`/api/orders/${o.no}`).subscribe(this.answer); }
  moreRice(o: Order) { this.http.patch<Order>(`/api/orders/${o.no}`, { rice: 5 }).subscribe(this.answer); }
  writeAgain(o: Order) { this.http.put<Order>(`/api/orders/${o.no}`, { rice: 3, sugar: 1 }).subscribe(this.answer); }
  cancel(o: Order) { this.http.delete<null>(`/api/orders/${o.no}`).subscribe(this.answer); }
}
