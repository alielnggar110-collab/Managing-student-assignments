import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { doctorGuard, studentGuard } from './guards/role.guard';

export const routes: Routes = [
  { path: 'auth', loadComponent: () => import('./auth/components/login/login.component').then(m => m.LoginComponent) },
  {
    path: 'doctor',
    loadComponent: () => import('./doctor/doctor.component').then(m => m.DoctorLayoutComponent),
    canActivate: [authGuard, doctorGuard],
    children: [
      { path: '', loadComponent: () => import('./doctor/pages/dashboard/dashboard.component').then(m => m.DoctorDashboardComponent) },
      { path: 'create', loadComponent: () => import('./doctor/pages/new-e/new-e.component').then(m => m.CreateExamComponent) },
      { path: 'students', loadComponent: () => import('./doctor/pages/students/students.component').then(m => m.DoctorStudentsComponent) },
    ],
  },
  {
    path: 'student',
    loadComponent: () => import('./students/student.component').then(m => m.StudentLayoutComponent),
    canActivate: [authGuard, studentGuard],
    children: [
      { path: '', loadComponent: () => import('./students/pages/exames/exames.component').then(m => m.StudentExamsComponent) },
      { path: 'exam/:id', loadComponent: () => import('./students/pages/take-exam/take-exam.component').then(m => m.TakeExamComponent) },
      { path: 'result/:id', loadComponent: () => import('./students/pages/result/result.component').then(m => m.ResultComponent) },
    ],
  },
  { path: '', redirectTo: '/auth', pathMatch: 'full' },
  { path: '**', redirectTo: '/auth' },
];