import { Component, inject, signal } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { KeyValuePipe } from '@angular/common'

@Component({
  selector: 'app-trip',
  imports: [KeyValuePipe],
  template: `
    @for (detail of trip() | keyvalue; track detail.key) {
      <p>{{ detail.key }}: {{ detail.value }}</p>
    }
    <p>{{ message() }}</p>
  `,
})
export class Trip {
  private http = inject(HttpClient)
  trip = signal<Record<string, unknown>>({})
  message = signal('')

  constructor() {
    this.http.get<Record<string, unknown>>('/api/trips/Esha').subscribe({
      next: (trip) => this.trip.set(trip),
      error: () => this.message.set('We could not find this trip.'),
    })
  }
}
