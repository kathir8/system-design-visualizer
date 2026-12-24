import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-my-order',
  // The frame. It comes once.
  template: `
    <h1>Your order: {{ status() }}</h1>
    <button (click)="ask()">Ask again</button>
  `,
})
export class MyOrderComponent {
  status = signal('...');

  constructor() {
    this.ask();
  }

  async ask() {
    // Bring only the small note, not a new page.
    const answer = await fetch('/api/order/1');
    const note = await answer.json();
    this.status.set(note.status);
  }
}
