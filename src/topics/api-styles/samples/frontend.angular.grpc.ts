import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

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
    // A browser cannot speak gRPC directly. So the page asks the shop in the normal way.
    this.http.get<Book[]>(`/books/${grade}`).subscribe({
      // Behind this address, the shop asked the store room with gRPC. The page does not notice it.
      next: (books) => this.message.set(books.map((book) => book.name).join(', ')),
      error: (e: HttpErrorResponse) => this.message.set(e.status === 404 ? 'No such class' : 'Try again later'),
    });
  }
}
