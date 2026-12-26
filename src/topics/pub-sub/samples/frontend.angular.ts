import { Component, OnDestroy, signal } from '@angular/core'

type Order = { id: number }

@Component({
  selector: 'app-orders',
  template: `
    <p>{{ state() }}</p>
    <ul>
      @for (order of orders(); track order.id) {
        <li>Order {{ order.id }}</li>
      }
    </ul>
  `,
})
export class Orders implements OnDestroy {
  orders = signal<Order[]>([])
  state = signal('Connecting')
  events = new EventSource('/events?reader=stock')

  constructor() {
    this.events.onopen = () => this.state.set('Live')
    this.events.onerror = () => this.state.set('Not connected. Trying again.')
    this.events.onmessage = (event) => {
      const order: Order = JSON.parse(event.data)
      this.orders.update((old) => [order, ...old])
    }
  }

  ngOnDestroy() {
    this.events.close()
  }
}
