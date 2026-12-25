import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, Injectable, inject, signal } from '@angular/core';

export interface Parcel { no: number; place: string }

// The only place in the app that knows the API.
@Injectable({ providedIn: 'root' })
export class CourierApi {
  private http = inject(HttpClient);
  send(address: string, pin: string) { return this.http.post<Parcel>('/api/v2/parcels', { address, pin }); }
  find(no: number) { return this.http.get<Parcel>(`/api/parcels/${no}`); }
  all(no: number, kg: number) { return this.http.get<{ parcel: Parcel; cost: { price: number } }>('/api/all', { params: { no, kg } }); }
  price(kg: number) { return this.http.get<{ price: number }>('/api/price', { params: { kg } }); }
}

@Component({
  selector: 'app-courier',
  template: `
    <input #address placeholder="Address">
    <input #pin placeholder="PIN code">
    <button (click)="send(address.value, pin.value)">Send a parcel</button>
    <button (click)="cost()">What does it cost?</button>
    <input #no placeholder="Parcel number">
    <button (click)="where(+no.value)">Where is it?</button>
    <button (click)="both(+no.value)">Place and price at once</button>
    <p>{{ message() }}</p>
  `,
})
export class CourierComponent {
  private api = inject(CourierApi);
  message = signal('');

  private problem = (e: HttpErrorResponse) => this.message.set(e.error?.message ?? 'No answer');

  send(address: string, pin: string) {
    this.api.send(address, pin).subscribe({ next: (p) => this.message.set(`Your number is ${p.no}`), error: this.problem });
  }
  where(no: number) {
    this.api.find(no).subscribe({ next: (p) => this.message.set(`It is here now: ${p.place}`), error: this.problem });
  }
  both(no: number) {
    this.api.all(no, 2).subscribe({ next: (a) => this.message.set(`${a.parcel.place ?? 'Not found'}, ₹${a.cost.price}`), error: this.problem });
  }
  cost() {
    this.api.price(2).subscribe({ next: (a) => this.message.set(`2 kg costs ₹${a.price}`), error: this.problem });
  }
}
