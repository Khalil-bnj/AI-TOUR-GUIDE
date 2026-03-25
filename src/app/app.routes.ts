import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/public/public-layout.component').then(m => m.PublicLayoutComponent),
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./features/home/routes').then(m => m.HOME_ROUTES),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
