import { Component, inject, signal } from '@angular/core'
import { HttpClient } from '@angular/common/http'

type Book = { title: string; price: number }

@Component({
  selector: 'app-books',
  template: `
    @for (book of books(); track book.title) {
      <p>{{ book.title }}: ₹{{ book.price }}</p>
    }
    <p>{{ message() }}</p>
  `,
})
export class Books {
  private http = inject(HttpClient)
  books = signal<Book[]>([])
  message = signal('')

  constructor() {
    const params = { from: 40, to: 60 }
    this.http.get<Book[]>('/api/books', { params }).subscribe({
      next: (books) => this.books.set(books),
      error: () => this.message.set('Please try again later.'),
    })
  }
}
