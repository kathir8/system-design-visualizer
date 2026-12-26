import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

// The ready set. The page uses only the name, but everything comes.
interface Book { name: string; price: number; pages: number }

@Component({
  selector: 'app-books',
  template: `
    <input #grade type="number" placeholder="Class">
    <button (click)="show(+grade.value)">Show</button>
    <p>{{ message() }}</p>
  `,
})
export class BooksComponent {
  private http = inject(HttpClient);
  message = signal('');

  show(grade: number) {
    // REST: every thing has its own address, and GET means "give it to me".
    this.http.get<Book[]>(`/books/${grade}`).subscribe({
      next: (books) => this.message.set(books.map((book) => book.name).join(', ')),
      error: (e: HttpErrorResponse) => this.message.set(e.status === 404 ? 'No such class' : 'Try again later'),
    });
  }
}
