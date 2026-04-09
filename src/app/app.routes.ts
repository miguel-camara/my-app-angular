import { CounterPageComponent } from './pages/counter/counter-page.component';
import { Routes } from '@angular/router';
import { HeroPageComponent } from './pages/hero/hero-page.component';
import { DragonballPageComponent } from './pages/dragonball/dragonball-page.component';
import { DragonballPageSuperComponent } from './pages/dragonball-super/dragonball-page-super.component';

export const routes: Routes = [
  {
    path: '',
    component: CounterPageComponent,
  },
  {
    path: 'hero',
    component: HeroPageComponent
  },
  {
    path: 'dragonball',
    component: DragonballPageComponent
  },
  {
    path: 'dragonball-super',
    component: DragonballPageSuperComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];
