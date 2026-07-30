import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-signal-demo',
  imports: [],
  template: ` The square value is: {{ square() }} `,
  styles: ``,
})
export class SignalDemo {
  number = signal(74);

  square = computed(() => this.number() * this.number());
}
