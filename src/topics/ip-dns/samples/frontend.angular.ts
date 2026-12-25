import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-address',
  template: `
    <input #name value="example.com" aria-label="Website name" />
    <button (click)="find(name.value)">Find the address</button>
    <p>{{ text() }}</p>
  `,
})
export class AddressComponent {
  private http = inject(HttpClient);
  text = signal('');

  find(name: string) {
    // Our own server looks up the name for us.
    this.http
      .get<{ address: string }>('/api/address', { params: { name } })
      .subscribe({
        next: (answer) => this.text.set(`${name} is at ${answer.address}`),
        error: (problem: HttpErrorResponse) =>
          this.text.set(problem.status === 404 ? `No address for ${name}` : 'The server did not answer'),
      });
  }
}
