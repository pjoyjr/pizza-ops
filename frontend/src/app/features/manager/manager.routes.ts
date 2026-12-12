import { Routes } from '@angular/router';

export const MANAGER_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/manager-layout/manager-layout')
        .then(m => m.ManagerLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/manager-page/manager-page')
            .then(m => m.ManagerPage)
      }
    ]
  }
];