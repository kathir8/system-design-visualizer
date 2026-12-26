import { Component, inject, signal } from '@angular/core'
import { HttpClient } from '@angular/common/http'

type Order = { number: number; name: string }

@Component({
  selector: 'app-orders',
  template: `
    <input #text placeholder="Order number or name" />
    <button (click)="find(text.value.trim())">Search</button>
    @for (order of orders(); track order.number) {
      <p>Order {{ order.number }}: {{ order.name }}</p>
    }
    <p>{{ message() }}</p>
  `,
})
export class Orders {
  private http = inject(HttpClient)
  orders = signal<Order[]>([])
  message = signal('')

  find(text: string) {
    const key = /^\d+$/.test(text) ? 'number' : 'name'
    this.http.get<Order[]>('/api/orders', { params: { [key]: text } }).subscribe({
      next: (orders) => {
        this.orders.set(orders)
        this.message.set(orders.length ? '' : 'No order found')
      },
      error: () => this.message.set('This did not work. Please try again.'),
    })
  }
}
