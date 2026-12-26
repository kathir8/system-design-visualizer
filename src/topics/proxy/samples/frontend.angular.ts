import { HttpClient } from '@angular/common/http'
import { Component, inject, Injectable, signal } from '@angular/core'
import { map, Observable } from 'rxjs'

// The app asks only its own website. Which server gives the answer is a secret of the reverse proxy.
@Injectable({ providedIn: 'root' })
export class Website {
  private http = inject(HttpClient)

  ask(kind: string): Observable<string> {
    return this.http.get<{ text: string }>(`/api/${kind}`).pipe(map(({ text }) => text)) // no server name here, only a path
  }
}

@Component({
  selector: 'app-website',
  template: `
    @for (kind of kinds; track kind) {
      <button (click)="show(kind)">Show {{ kind }}</button>
    }
    <p>{{ message() }}</p>`,
})
export class WebsitePage {
  private website = inject(Website)
  kinds = ['pages', 'payments', 'photos']
  message = signal('')

  show(kind: string) {
    this.website.ask(kind).subscribe({
      next: (text) => this.message.set(text),
      error: () => this.message.set('Please try again in a minute.'), // such as 502, when the server behind the proxy is away
    })
  }
}
