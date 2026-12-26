import { Component, DestroyRef, inject, signal } from '@angular/core';

@Component({
  selector: 'app-news',
  template: `
    <ul>@for (text of news(); track $index) { <li>{{ text }}</li> }</ul>
    <input #box> <button (click)="say(box)">Send</button>
  `,
})
export class NewsComponent {
  news = signal<string[]>([]);
  private last = 0; // the number of the last news that this page has
  private closed = false;
  private socket = this.connect();

  constructor() {
    inject(DestroyRef).onDestroy(() => { this.closed = true; this.socket.close(); });
  }

  private connect(): WebSocket {
    // ws:// or wss://, on the same server as this page.
    const server = location.origin.replace('http', 'ws');
    const socket = new WebSocket(`${server}/talk?after=${this.last}`);
    socket.onmessage = (event) => {
      const { id, text } = JSON.parse(event.data);
      if (id) this.last = id; // an "OK" for our own words has no number
      this.news.update((old) => [...old, text]);
    };
    // Nobody connects again for us. We must do it.
    socket.onclose = () => setTimeout(() => { if (!this.closed) this.socket = this.connect(); }, 3000);
    return socket;
  }

  say(box: HTMLInputElement) {
    if (this.socket.readyState !== WebSocket.OPEN) return; // not connected now
    // Speak at any time, on the same line.
    this.socket.send(box.value);
    box.value = '';
  }
}
