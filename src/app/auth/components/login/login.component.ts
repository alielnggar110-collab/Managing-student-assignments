import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../../shared/services/toast.service';
import { LoadingService } from '../../../shared/services/loading.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule], // FormsModule بس، مفيش Reactive
  templateUrl: './login.component.html',
})
export class LoginComponent {
  tab = signal<'login' | 'register'>('login');
  role = signal<'doctor' | 'student'>('doctor');
  errorMsg = signal<string>('');

  // متغيرات عادية عشان ngModel يشتغل
  name = '';
  email = '';
  password = '';

  constructor(
    private auth: AuthService,
    private toast: ToastService,
    private loading: LoadingService,
    private router: Router,
  ) {}

  submit(): void {
    this.errorMsg.set('');

    if (!this.email || !this.password) {
      this.errorMsg.set('يرجى ملء جميع الحقول');
      return;
    }

    if (this.tab() === 'login') {
      this.loading.show();
      this.auth.login(this.email.trim(), this.password.trim(), this.role()).then(res => {
        this.loading.hide();
        if (res.ok) {
          this.toast.show(res.msg, 'info');
          this.router.navigate([this.role() === 'doctor' ? '/doctor' : '/student']);
        } else {
          this.errorMsg.set(res.msg);
        }
      });
    } else {
      if (!this.name) { this.errorMsg.set('يرجى إدخال الاسم'); return; }
      this.loading.show();
      this.auth.register(this.name.trim(), this.email.trim(), this.password.trim(), this.role()).then(res => {
        this.loading.hide();
        if (res.ok) {
          this.toast.show(res.msg, 'success');
          this.router.navigate([this.role() === 'doctor' ? '/doctor' : '/student']);
        } else {
          this.errorMsg.set(res.msg);
        }
      });
    }
  }
}