import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { defer, repeat, retry } from 'rxjs';

interface News { id: number; text: string }

@Component({
  selector: 'app-news',
  template: `<ul>@for (item of news(); track item.id) { <li>{{ item.text }}</li> }</ul>`,
})
export class NewsComponent {
  private http = inject(HttpClient);
  news = signal<News[]>([]);

  constructor() {
    // The answer comes only when there is news, or after 25 quiet seconds.
    defer(() => this.http.get<News[]>('/wait', { params: { after: this.news().at(-1)?.id ?? 0 } })).pipe(
      retry({ delay: 3000, resetOnSuccess: true }), // after an error, rest 3 seconds
      repeat(), // after an answer, ask again at once
      takeUntilDestroyed(), // hang up when the page is closed
    ).subscribe((fresh) => this.news.update((old) => [...old, ...fresh]));
  }
}
