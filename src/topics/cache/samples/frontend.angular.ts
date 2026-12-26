import { HttpClient } from '@angular/common/http'
import { Component, inject, Injectable, signal } from '@angular/core'
import { Observable, of, tap } from 'rxjs'

type Paper = { name: string; text: string }
const KEEP = 30_000 // a copy may stay for 30 seconds

@Injectable({ providedIn: 'root' })
export class Papers {
  private http = inject(HttpClient)
  private copies = new Map<string, { paper: Paper; until: number }>()

  read(name: string): Observable<Paper> {
    const copy = this.copies.get(name)
    if (copy && copy.until > Date.now()) return of(copy.paper) // no request at all
    return this.http.get<Paper>(`/api/papers/${name}`).pipe(
      tap((paper) => this.copies.set(name, { paper, until: Date.now() + KEEP })),
    )
  }

  change(name: string, text: string): Observable<Paper> {
    return this.http.put<Paper>(`/api/papers/${name}`, text).pipe(
      tap(() => this.copies.delete(name)), // our own copy is old now
    )
  }
}

@Component({
  selector: 'app-timetable',
  template: `
    <button (click)="show()">Show the timetable</button>
    <p>{{ message() }}</p>`,
})
export class Timetable {
  private papers = inject(Papers)
  message = signal('')

  show() {
    this.papers.read('timetable').subscribe({
      next: ({ text }) => this.message.set(text),
      error: () => this.message.set('Please try again in a minute.'),
    })
  }
}
