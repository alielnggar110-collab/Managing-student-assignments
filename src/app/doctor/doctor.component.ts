import { Component, computed, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../auth/services/auth.service';
import { ThemeService } from '../shared/services/theme.service';
import { LoadingService } from '../shared/services/loading.service';
import { Router } from '@angular/router';
import { NgClass } from "@angular/common";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-doctor-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgClass , CommonModule],
  templateUrl: './doctor.component.html',
})
export class DoctorLayoutComponent {
  sidebarOpen = signal(false);
  darkMode = computed(() => this.theme.darkMode());
  userName = computed(() => this.auth.currentUser()?.name || '');

  links = [
    { path: '/doctor', icon: 'fa-chart-pie', label: 'لوحة التحكم' },
    { path: '/doctor/create', icon: 'fa-plus-circle', label: 'إنشاء امتحان' },
    { path: '/doctor/students', icon: 'fa-users', label: 'الطلاب والدرجات' },
  ];

  constructor(
    private auth: AuthService,
    private theme: ThemeService,
    private loading: LoadingService,
    private router: Router,
  ) {}

  toggleDark(): void { this.theme.toggle(); }

logout(): void {
    this.loading.show();
    setTimeout(() => {
      this.auth.logout();
      this.loading.hide();
      this.router.navigate(['/auth']);
    }, 600);
  }

  closeSidebar(): void { this.sidebarOpen.set(false); }
}