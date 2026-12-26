import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY, catchError, exhaustMap, timer } from 'rxjs';

interface Board { boxes: number }

@Component({
  selector: 'app-board',
  template: `<b>{{ boxes() }} boxes</b>`,
})
export class BoardComponent {
  private http = inject(HttpClient);
  boxes = signal(0);

  constructor() {
    timer(0, 3000).pipe(
      // We ask our own server. It heard the news from the webhook.
      exhaustMap(() => this.http.get<Board>('/board').pipe(catchError(() => EMPTY))),
      takeUntilDestroyed(), // stop asking when the page is closed
    ).subscribe((board) => this.boxes.set(board.boxes));
  }
}
