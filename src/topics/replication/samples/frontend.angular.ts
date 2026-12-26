import { Component, inject, signal } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { KeyValuePipe } from '@angular/common'

@Component({
  selector: 'app-houses',
  imports: [KeyValuePipe],
  template: `
    @for (house of houses() | keyvalue; track house.key) {
      <p>House {{ house.key }}: {{ house.value }}</p>
    }
    <button (click)="take('3', 'Meena')">Take House 3</button>
    <p>{{ message() }}</p>
  `,
})
export class Houses {
  private http = inject(HttpClient)
  private askNewestUntil = 0
  houses = signal<Record<string, string>>({})
  message = signal('')

  constructor() {
    this.show()
  }

  show() {
    const newest = Date.now() < this.askNewestUntil
    this.http.get<Record<string, string>>(newest ? '/api/houses?newest' : '/api/houses').subscribe({
      next: (houses) => this.houses.set(houses),
      error: () => this.message.set('This did not work. Please try again.'),
    })
  }

  take(house: string, name: string) {
    this.http.put(`/api/houses/${house}`, name).subscribe({
      next: () => {
        this.askNewestUntil = Date.now() + 10_000
        this.show()
      },
      error: () => this.message.set('This did not work. Please try again.'),
    })
  }
}
