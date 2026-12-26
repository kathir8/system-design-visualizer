import { Component, inject, signal } from '@angular/core'
import { HttpClient, HttpErrorResponse } from '@angular/common/http'

@Component({
  selector: 'app-pay',
  template: `
    <button [disabled]="waiting()" (click)="pay()">Pay ₹30 to Meena</button>
    <p>{{ message() }}</p>
  `,
})
export class Pay {
  private http = inject(HttpClient)
  waiting = signal(false)
  message = signal('')

  pay() {
    this.waiting.set(true)
    this.message.set('Please wait.')
    const payment = { from: 'Ravi', to: 'Meena', amount: 30 }
    this.http.post('/api/payments', payment).subscribe({
      next: () => this.end('Paid.'),
      error: (e: HttpErrorResponse) => this.end(e.status === 409
        ? 'Not possible. Nothing was changed.'
        : 'We do not know if it worked. Look at your balance first.'),
    })
  }

  private end(text: string) {
    this.message.set(text)
    this.waiting.set(false)
  }
}
