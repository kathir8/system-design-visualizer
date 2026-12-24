import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-sweet-shop',
  // Words: what the page says
  template: `
    <h1>Sweet shop</h1>
    <p>Laddu: <b>{{ price() }}</b> rupees</p>
    <button (click)="buy()">{{ label() }}</button>
  `,
  // Looks: colours and shapes
  styles: `
    h1 { color: blue; }
    button { background: gold; }
  `,
})
export class SweetShopComponent {
  price = signal(20);
  label = signal('Buy');

  // Actions: what a tap does
  buy() {
    this.label.set('Thank you!');
  }
}
