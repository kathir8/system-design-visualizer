import { HttpClient, HttpErrorResponse } from '@angular/common/http'
import { Component, inject, signal } from '@angular/core'

@Component({
  selector: 'app-coupon',
  template: `<button (click)="take(2)">Use my coupon</button> <p>{{ message() }}</p>`,
})
export class Coupon {
  private http = inject(HttpClient)
  message = signal('')

  take(user: number) {
    // One address, no matter how many servers there are.
    this.http.post(`/api/coupons/${user}`, null).subscribe({
      next: () => this.message.set('The coupon is yours.'),
      error: (problem: HttpErrorResponse) =>
        this.message.set(problem.status === 409 ? 'You already used this coupon.' : 'Please try again in a minute.'),
    })
  }
}
