import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

// The list: only the names. No price and no pages will come.
const query = 'query Books($grade: Int!) { books(grade: $grade) { name } }';
interface Answer { data?: { books: { name: string }[] }; errors?: { message: string }[] }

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
    // GraphQL: always the same address, and the list goes inside the request.
    this.http.post<Answer>('/graphql', { query, variables: { grade } }).subscribe({
      // A mistake in the list can also come back with the status 200.
      next: ({ data, errors }) => this.message.set(errors || !data
        ? 'Try again later'
        : data.books.map((book) => book.name).join(', ') || 'No such class'),
      error: () => this.message.set('Try again later'),
    });
  }
}
