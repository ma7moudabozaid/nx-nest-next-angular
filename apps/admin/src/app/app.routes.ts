import { Routes } from '@angular/router';
import { authGuard } from '@saas/admin-auth-data-access';

export const appRoutes: Routes = [
  {
    path: 'auth',
    loadChildren: () =>
      import('@saas/admin-auth-feature').then((m) => m.authRoutes),
  },
  {
    path: 'products',
    canActivate: [authGuard],
    loadChildren: () =>
      import('@saas/admin-products-feature').then((m) => m.productRoutes),
  },
  {
    path: 'categories',
    canActivate: [authGuard],
    loadChildren: () =>
      import('@saas/admin-categories-feature').then((m) => m.categoryRoutes),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadChildren: () =>
      import('@saas/admin-dashboard-feature').then((m) => m.dashboardRoutes),
  },
  { path: '**', redirectTo: '' },
];
