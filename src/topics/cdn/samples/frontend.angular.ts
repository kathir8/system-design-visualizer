import { HttpClient } from '@angular/common/http'
import { Component, inject, Injectable, signal } from '@angular/core'
import { map, Observable, switchMap } from 'rxjs'

// The CDN stands in front of the whole website, so every address here goes to the nearest edge server first.
@Injectable({ providedIn: 'root' })
export class Pages {
  private http = inject(HttpClient)

  news(): Observable<string> {
    return this.http.get<{ file: string }>('/api/news').pipe( // small, and new after 10 seconds
      switchMap(({ file }) => this.http.get(file, { responseType: 'text' })), // such as /files/news.2.txt
    )
  }

  account(): Observable<string> {
    return this.http.get<{ text: string }>('/api/account').pipe(map(({ text }) => text)) // comes from the origin every time
  }
}

@Component({
  selector: 'app-newspaper',
  template: `
    <button (click)="show(pages.news())">Show the News</button>
    <button (click)="show(pages.account())">Show my account</button>
    <p>{{ message() }}</p>`,
})
export class Newspaper {
  pages = inject(Pages)
  message = signal('')

  show(page: Observable<string>) {
    page.subscribe({
      next: (text) => this.message.set(text),
      error: () => this.message.set('Please try again in a minute.'),
    })
  }
}
