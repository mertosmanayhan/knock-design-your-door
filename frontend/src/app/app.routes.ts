import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/door/door.component').then((m) => m.DoorComponent),
  },
  {
    path: 'experience',
    loadComponent: () =>
      import('./features/experience/experience.component').then(
        (m) => m.ExperienceComponent
      ),
  },
  { path: '**', redirectTo: '' },
];
