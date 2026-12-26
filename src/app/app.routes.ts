import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'student-list',
    loadComponent: () =>
      import('./student-list/student-list.page').then((m) => m.StudentListPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  }
];
