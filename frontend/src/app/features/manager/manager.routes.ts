import { Routes } from '@angular/router';

export const MANAGER_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/manager-page/manager-page').then(m => m.ManagerPage)
  }
];