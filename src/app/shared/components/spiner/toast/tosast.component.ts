import { Component } from '@angular/core';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    <div class="fixed top-5 left-5 z-[9998] flex flex-col gap-3 pointer-events-none" style="max-width:380px">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="pointer-events-auto flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl text-sm font-semibold
          {{ toastService.getClasses(toast.type) }} {{ toast.leaving ? 'toast-out' : 'toast-in' }}">
          <i class="fa-solid {{ toastService.getIcon(toast.type) }} text-lg"></i>
          <span>{{ toast.message }}</span>
        </div>
      }
    </div>
  `,
})
export class ToastComponent {
  constructor(public toastService: ToastService) {}
}