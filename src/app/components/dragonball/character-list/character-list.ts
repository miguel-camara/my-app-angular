import { Component, input } from '@angular/core';
import type { Character } from '../../../interfaces/character.interface';

@Component({
  selector: 'app-character-list',
  templateUrl: './character-list.html',
})
export class CharacterList {
  characters = input.required<Character[]>();
  listTitle = input.required<string>();
}
