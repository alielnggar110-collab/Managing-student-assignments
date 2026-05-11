import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  leaving: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  toasts = signal<Toast[]>([]);

  private colors: Record<ToastType, string> = {
    success: 'bg-emerald-600 text-white',
    error: 'bg-rose-600 text-white',
    info: 'bg-teal-600 text-white',
    warning: 'bg-amber-500 text-white',
  };

  private icons: Record<ToastType, string> = {
    success: 'fa-circle-check',
    error: 'fa-circle-xmark',
    info: 'fa-circle-info',
    warning: 'fa-triangle-exclamation',
  };

  show(message: string, type: ToastType = 'success'): void {
    const id = Date.now().toString(36);
    this.toasts.update(list => [...list, { id, message, type, leaving: false }]);
    setTimeout(() => {
      this.toasts.update(list => list.map(t => t.id === id ? { ...t, leaving: true } : t));
      setTimeout(() => this.toasts.update(list => list.filter(t => t.id !== id)), 400);
    }, 3000);
  }

  getClasses(type: ToastType): string { return this.colors[type]; }
  getIcon(type: ToastType): string { return this.icons[type]; }
}