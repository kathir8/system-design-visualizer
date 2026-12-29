import { HttpClient } from '@angular/common/http'
import { Component, inject, signal } from '@angular/core'

@Component({
  selector: 'app-booking',
  template: `
    <button type="button" (click)="book('A7', '2027-01-14T18:00:00Z')">Book seat A7</button>
    <p aria-live="polite">{{ message() }}</p>
  `,
})
export class Booking {
  private http = inject(HttpClient)
  message = signal('')

  book(seat: string, startsAt: string) {
    this.message.set('One moment...')
    this.http.post('/orders', { seat, startsAt }, { observe: 'response' }).subscribe({
      next: (answer) => this.message.set(answer.status === 202 ? 'Booked. Your ticket comes by mail.' : 'Please look again.'),
      error: () => this.message.set('We are not sure that it worked. Check your bookings before you try again.'),
    })
  }
}
