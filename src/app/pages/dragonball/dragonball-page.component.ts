import { Component, signal } from '@angular/core';
import { Character } from '../../interfaces/character.interface';

@Component({
  templateUrl: './dragonball-page.component.html',
})
export class DragonballPageComponent {
  protected name = signal<string>('Gohan');
  protected power = signal<number>(1000);

  protected characters = signal<Character[]>([
    {
      id: 1,
      name: 'Vegeta',
      power: 8000
    },
    {
      id: 2,
      name: 'Goku',
      power: 9001
    },
    {
      id: 3,
      name: 'Piccolo',
      power: 3000
    },
    {
      id: 4,
      name: 'Dios Yamcha',
      power: 500
    }
  ]);

  addCharacter() {

    const character: Character = {
      id: this.characters().length + 1,
      name: this.name(),
      power: this.power(),
    };

    this.characters.update((value) => [...value, character])
    this.resetInput();
  }

  resetInput() {
    this.name.set('');
    this.power.set(0);
  }

}
