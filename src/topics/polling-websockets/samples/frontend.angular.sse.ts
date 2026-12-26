import { Component, DestroyRef, inject, signal } from '@angular/core';

@Component({
  selector: 'app-news',
  template: `
    <p>{{ state() }}</p>
    <ul>@for (text of news(); track $index) { <li>{{ text }}</li> }</ul>
  `,
})
export class NewsComponent {
  news = signal<string[]>([]);
  state = signal('Connecting...');
  private last = '0'; // the number of the last news that this page has
  private timer = 0;
  private events = this.listen();

  constructor() {
    // An open line takes a place on the server, so close it with the page.
    inject(DestroyRef).onDestroy(() => { clearTimeout(this.timer); this.events.close(); });
  }

  private listen(): EventSource {
    // One request. The answer stays open, and news keeps coming on it.
    const events = new EventSource(`/events?after=${this.last}`);
    events.onopen = () => this.state.set('Listening');
    events.onmessage = (event) => {
      this.last = event.lastEventId;
      this.news.update((old) => [...old, event.data]);
    };
    events.onerror = () => {
      this.state.set('Connecting again...');
      // If the line breaks, the browser connects again by itself.
      // CLOSED means that it gave up. Then we start a new one.
      if (events.readyState !== EventSource.CLOSED) return;
      this.timer = window.setTimeout(() => { this.events = this.listen(); }, 3000);
    };
    return events;
  }
}
