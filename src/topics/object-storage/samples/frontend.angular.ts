import { HttpClient } from '@angular/common/http'
import { Component, inject, Injectable, signal } from '@angular/core'
import { map, Observable, switchMap } from 'rxjs'

// The server only gives links. The photo itself goes straight to the storage and comes straight from there.
@Injectable({ providedIn: 'root' })
export class Photos {
  private http = inject(HttpClient)

  save(file: File): Observable<string> {
    return this.http.post<{ key: string; saveLink: string }>('/api/photos', { name: file.name }).pipe(
      switchMap(({ key, saveLink }) =>
        this.http.put(saveLink, file, { headers: { 'Content-Type': file.type } }).pipe(map(() => key))),
    )
  }

  link(key: string): Observable<string> {
    return this.http.get<{ link: string }>(`/api/photos/${key}`).pipe(map(({ link }) => link))
  }
}

@Component({
  selector: 'app-photo',
  template: `
    <input type="file" accept="image/png, image/jpeg" (change)="pick($event)">
    @if (link()) {
      <img [src]="link()" (error)="again()" alt="Your photo">
    }
    <p>{{ message() }}</p>`,
})
export class Photo {
  private photos = inject(Photos)
  private key = ''
  private tries = 0
  link = signal('')
  message = signal('')

  pick(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (!file) return
    this.photos.save(file).subscribe({
      next: (key) => { this.key = key; this.tries = 0; this.load() },
      error: () => this.message.set('This did not work. Please try again.'),
    })
  }

  // The link was too old: get one new link.
  again() {
    if (this.tries++ < 1) this.load()
  }

  private load() {
    this.photos.link(this.key).subscribe({
      next: (link) => { this.link.set(link); this.message.set(`Saved as ${this.key}`) },
      error: () => this.message.set('This did not work. Please try again.'),
    })
  }
}
