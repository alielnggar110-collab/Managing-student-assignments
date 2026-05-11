import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  darkMode = signal<boolean>(false);

  constructor() {
    const saved = localStorage.getItem('darkMode') === 'true';
    this.darkMode.set(saved);
    this.apply();
  }

  toggle(): void {
    this.darkMode.update(v => !v);
    localStorage.setItem('darkMode', String(this.darkMode()));
    this.apply();
  }

  private apply(): void {
    document.documentElement.classList.toggle('dark', this.darkMode());
  }
}