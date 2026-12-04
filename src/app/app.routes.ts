import { Routes } from '@angular/router';
import { adminGuard, authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then(m => m.DashboardPageComponent)
  },
  {
    path: 'students',
    loadComponent: () =>
      import('./pages/students/students.component').then(m => m.StudentsPageComponent)
  },
  {
    path: 'students/new',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/student-form/student-form.component').then(m => m.StudentFormPageComponent)
  },
  {
    path: 'students/:id',
    loadComponent: () =>
      import('./pages/student-detail/student-detail.component').then(m => m.StudentDetailPageComponent)
  },
  {
    path: 'formations',
    loadComponent: () =>
      import('./pages/formations/formations.component').then(m => m.FormationsPageComponent)
  },
  {
    path: 'formations/:id',
    loadComponent: () =>
      import('./pages/formation-detail/formation-detail.component').then(m => m.FormationDetailPageComponent)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then(m => m.LoginPageComponent)
  },
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then(m => m.DashboardPageComponent)
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then(m => m.NotFoundPageComponent)
  }
];
