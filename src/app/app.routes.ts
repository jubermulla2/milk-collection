import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [

  // 👉 Blank route
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // 👉 Login (NO layout)
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login.component')
        .then(c => c.LoginComponent)
  },

  //   👉 Protected layout
  {
    path: '',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./layout/layout.component')
        .then(c => c.LayoutComponent),
    children: [
      {
        path: 'milk-collection',
        loadComponent: () =>
          import('./features/customers/milk-entry/milk-entry.component')
            .then(c => c.MilkEntryComponent),
        data: { title: 'Todays Collection' }
      },
      {
        path: 'all-milk-collection',
        loadComponent: () =>
          import('./features/customers/all-milk-collection/all-milk-collection.component')
            .then(c => c.AllMilkCollectionComponent),
        data: { title: 'All Collection' }
      },
      {
        path: 'customers',
        loadComponent: () =>
          import('./features/customers/customer/customer.component')
            .then(c => c.CustomerComponent),
        data: { title: 'Customers' }
      }
    ]
  },

  // 👉 Fallback
  {
    path: '**',
    redirectTo: 'login'
  }
];
