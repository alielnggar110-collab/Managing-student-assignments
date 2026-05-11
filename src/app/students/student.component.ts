import { Component, computed } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../auth/services/auth.service';
import { ThemeService } from '../shared/services/theme.service';
import { LoadingService } from '../shared/services/loading.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './student.component.html',
})
export class StudentLayoutComponent {
  darkMode = computed(() => this.theme.darkMode());
  userName = computed(() => this.auth.currentUser()?.name || '');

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
}