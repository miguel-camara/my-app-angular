import { Component, signal } from '@angular/core';

@Component({
  templateUrl: './counter-page.component.html',
})
export class CounterPageComponent {
  protected counter = signal(0);

  incrementDecrementCounter(value: number): void {
    this.counter.update((val) => val + value);
  }

  resetCounter(): void {
    this.counter.set(0);
  }
}
