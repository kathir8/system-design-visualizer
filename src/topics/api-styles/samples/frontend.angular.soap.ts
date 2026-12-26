import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

// The form. Only one small number in it is really ours.
const form = (grade: number) => `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GetBooks xmlns="http://school-shop.example/"><grade>${grade}</grade></GetBooks>
  </soap:Body>
</soap:Envelope>`;

// The answer is XML too.
const texts = (xml: string, tag: string) =>
  [...new DOMParser().parseFromString(xml, 'text/xml').getElementsByTagName(tag)].map((part) => part.textContent);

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
    const headers = { 'Content-Type': 'text/xml; charset=utf-8', SOAPAction: '"http://school-shop.example/GetBooks"' };
    this.http.post('/soap', form(grade), { headers, responseType: 'text' }).subscribe({
      next: (xml) => this.message.set(texts(xml, 'name').join(', ')),
      // A mistake comes back as a Fault, with the reason inside.
      error: (e: HttpErrorResponse) => this.message.set(texts(String(e.error), 'faultstring')[0] ?? 'Try again later'),
    });
  }
}
