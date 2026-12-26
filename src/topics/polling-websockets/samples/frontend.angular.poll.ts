import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY, catchError, exhaustMap, timer } from 'rxjs';

interface News { id: number; text: string }

@Component({
  selector: 'app-news',
  template: `<ul>@for (item of news(); track item.id) { <li>{{ item.text }}</li> }</ul>`,
})
export class NewsComponent {
  private http = inject(HttpClient);
  news = signal<News[]>([]);

  constructor() {
    // Ask now, and then every 5 seconds. Skip a turn if the last answer is still on its way.
    timer(0, 5000).pipe(
      exhaustMap(() => this.ask()),
      takeUntilDestroyed(), // stop asking when the page is closed
    ).subscribe((fresh) => this.news.update((old) => [...old, ...fresh]));
  }

  private ask() {
    const after = this.news().at(-1)?.id ?? 0;
    // One failed question is no problem. The next one brings the news.
    return this.http.get<News[]>('/news', { params: { after } }).pipe(catchError(() => EMPTY));
  }
}
