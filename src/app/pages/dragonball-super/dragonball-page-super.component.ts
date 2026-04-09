import { Component, inject } from '@angular/core';
import { CharacterList } from '../../components/dragonball/character-list/character-list';
import { CharacterAdd } from '../../components/dragonball/character-add/character-add';
import { DragonballService } from '../../services/dragonball.service';
import { Character } from '../../interfaces/character.interface';


@Component({
  templateUrl: './dragonball-page-super.component.html',
  imports: [CharacterList, CharacterAdd],


})
export class DragonballPageSuperComponent {

  public dragonballService = inject(DragonballService);

  // constructor(public dragonballService: DragonballService){}

}
