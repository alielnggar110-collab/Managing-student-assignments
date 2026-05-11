import { Component } from '@angular/core';
import { LoadingService } from '../../services/loading.service';

@Component({
  selector: 'app-spinner',
  standalone: true,
  template: `
    @if (loadingService.loading()) {
      <div class="fixed inset-0 z-[9999] bg-black/20 dark:bg-black/40 backdrop-blur-sm flex items-center justify-center">
        <div class="flex flex-col items-center gap-4">
          <div class="relative w-16 h-16">
            <div class="absolute inset-0 rounded-full border-4 border-teal-200 dark:border-teal-900"></div>
            <div class="absolute inset-0 rounded-full border-4 border-transparent border-t-teal-600 dark:border-t-teal-400" style="animation:spin .8s linear infinite"></div>
          </div>
          <span class="text-sm font-semibold text-teal-700 dark:text-teal-300">جاري التحميل...</span>
        </div>
      </div>
    }
  `,
})
export class SpinnerComponent {
  constructor(public loadingService: LoadingService) {}
}