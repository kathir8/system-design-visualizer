import { HttpClient, HttpErrorResponse } from '@angular/common/http'
import { Component, inject, signal } from '@angular/core'

@Component({
  selector: 'app-cart',
  template: `
    <button (click)="add('tea')">Add tea</button>
    <button (click)="buy()">Buy</button>
    <p>{{ message() }}</p>`,
})
export class Cart {
  private http = inject(HttpClient)
  message = signal('')

  // The browser keeps the cookie of the server and sends it with every request by itself.
  add(item: string) {
    this.http.post<{ cart: string[] }>(`/api/cart/${item}`, null).subscribe({
      next: ({ cart }) => this.message.set(`In your cart: ${cart.join(', ')}`),
      error: () => this.message.set('Please try again in a minute.'),
    })
  }

  buy() {
    this.http.post<{ bought: string[] }>('/api/buy', null).subscribe({
      next: ({ bought }) => this.message.set(`You bought: ${bought.join(', ')}`),
      error: (problem: HttpErrorResponse) =>
        this.message.set(problem.status === 409 ? 'Your cart is empty. Please add your things again.' : 'Please try again in a minute.'),
    })
  }
}
