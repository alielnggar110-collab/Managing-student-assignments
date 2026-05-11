import { Injectable, signal } from '@angular/core';
import { User } from '../../models/user.model';
import { ApiService } from '../../../../src/app/shared/services/api.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = signal<User | null>(null);

  constructor(private api: ApiService) {
    const saved = localStorage.getItem('currentUser');
    if (saved) this.currentUser.set(JSON.parse(saved));
  }

  login(email: string, password: string, role: 'doctor' | 'student'): Promise<{ ok: boolean; msg: string }> {
    return new Promise((resolve) => {
      this.api.get<User>('users').subscribe({
        next: (users) => {
          const user = users.find(u => u.email === email && u.password === password);
          if (!user) return resolve({ ok: false, msg: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' });
          if (user.role !== role) return resolve({ ok: false, msg: `هذا الحساب ليس حساب ${role === 'doctor' ? 'دكتور' : 'طالب'}` });
          this.currentUser.set(user);
          localStorage.setItem('currentUser', JSON.stringify(user));
          resolve({ ok: true, msg: `مرحباً بك، ${user.name}` });
        },
        error: () => resolve({ ok: false, msg: 'خطأ في الاتصال بالسيرفر' }),
      });
    });
  }

  register(name: string, email: string, password: string, role: 'doctor' | 'student'): Promise<{ ok: boolean; msg: string }> {
    return new Promise((resolve) => {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return resolve({ ok: false, msg: 'صيغة البريد الإلكتروني غير صحيحة' });
      if (password.length < 4) return resolve({ ok: false, msg: 'كلمة المرور يجب أن تكون 4 أحرف على الأقل' });

      this.api.get<User>('users').subscribe({
        next: (users) => {
          if (users.some(u => u.email === email)) return resolve({ ok: false, msg: 'هذا البريد الإلكتروني مسجل بالفعل' });

          const newUser: User = { name, email, password, role };
          this.api.post('users', newUser).subscribe({
            next: (created) => {
              this.currentUser.set(created);
              localStorage.setItem('currentUser', JSON.stringify(created));
              resolve({ ok: true, msg: 'لقد تم التسجيل بنجاح' });
            },
            error: () => resolve({ ok: false, msg: 'خطأ في إنشاء الحساب' }),
          });
        },
        error: () => resolve({ ok: false, msg: 'خطأ في الاتصال بالسيرفر' }),
      });
    });
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem('currentUser');
  }

  isLoggedIn(): boolean { return this.currentUser() !== null; }
  isDoctor(): boolean { return this.currentUser()?.role === 'doctor'; }
  isStudent(): boolean { return this.currentUser()?.role === 'student'; }
}