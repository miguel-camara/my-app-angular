import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character.interface';

const loadFromLocalStorage = () => {
  const characters = localStorage.getItem('characters');

  return characters ? JSON.parse(characters) : [];
}

@Injectable({ providedIn: 'root' })
export class DragonballService {
  characters = signal<Character[]>(loadFromLocalStorage());

  saveToLocalStorage = effect(() => {
    console.log(`Character Length: ${this.characters().length}`);
    // if (!localStorage.getItem('characters')) {
    localStorage.setItem('characters', JSON.stringify(this.characters()))
    // } else {
    //   const characters: Character[] = JSON.parse(localStorage.getItem('charter')!);
    //   this.characters.set(characters)
    // }

  })

  addCharacter(character: Character) {

    this.characters.update((value) => [...value, character]
    )
  }
}
