import { Component, computed, signal } from '@angular/core';

@Component({
  templateUrl: './hero-page.component.html',
})
export class HeroPageComponent {


  protected name = signal('Ironman');
  protected age = signal(45);
  protected getHeroDescription = computed(() => `${this.name()} - ${this.age()}`);

  // getHeroDescription = (): string => `${this.name()} - ${this.age()}`;

  changeHero(): void {
    this.name.set('Spiderman');
    this.age.set(22);

  }

  resetForm(): void {
    this.name.set('Ironman');
    this.age.set(45);
  }

  chageAge(): void {
    this.age.set(60);
  }

}
