import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/mobile-permit-page/mobile-permit-page.component').then(
        m => m.MobilePermitPageComponent
      )
  },
  { path: '**', redirectTo: '' }
];
