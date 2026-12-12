import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pos',
    pathMatch: 'full'
  },
  {
    path: 'pos',
    loadChildren: () =>
      import('./features/pos/pos.routes').then(m => m.POS_ROUTES)
  },
  {
    path: 'kitchen',
    loadChildren: () =>
      import('./features/kitchen/kitchen.routes').then(m => m.KITCHEN_ROUTES)
  },
  {
    path: 'manager',
    loadChildren: () =>
      import('./features/manager/manager.routes').then(m => m.MANAGER_ROUTES)
  },
  {
    path: '**',
    redirectTo: 'pos'
  }
];