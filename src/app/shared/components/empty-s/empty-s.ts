import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
      <div class="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
        <i class="fa-solid {{ icon }} text-3xl text-slate-300 dark:text-slate-600"></i>
      </div>
      <p class="text-slate-500 dark:text-slate-400 font-semibold">{{ title }}</p>
      <p class="text-slate-400 dark:text-slate-500 text-sm mt-1">{{ subtitle }}</p>
    </div>
  `,
})
export class EmptyStateComponent {
  @Input() icon = 'fa-folder-open';
  @Input() title = 'لا توجد بيانات';
  @Input() subtitle = '';
}