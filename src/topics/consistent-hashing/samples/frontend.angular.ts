import { httpResource } from '@angular/common/http'
import { Component, computed, input } from '@angular/core'

interface Photo { photo: string; likes: number }

@Component({
  selector: 'app-photo-likes',
  template: `
    @if (photo.error()) {
      <p>This photo cannot be shown now</p>
    } @else if (photo.hasValue()) {
      <p>{{ photo.value().likes }} likes</p>
    }
  `,
})
export class PhotoLikes {
  id = input.required<number>()
  size = input<'small' | 'large'>('small')

  // The same photo must always have the same address, letter by letter.
  private url = computed(() => `/photos?id=${this.id()}&size=${this.size()}`)

  photo = httpResource<Photo>(() => this.url())
}
