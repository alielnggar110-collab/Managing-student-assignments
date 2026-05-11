import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  template: `
    @if (visible) {
      <div class="fixed inset-0 z-[9990] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" (click)="onBackdrop($event)">
        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 max-w-sm w-full scale-in shadow-2xl">
          <div class="w-14 h-14 bg-rose-100 dark:bg-rose-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="fa-solid fa-trash-can text-rose-500 text-xl"></i>
          </div>
          <h3 class="text-lg font-bold text-center text-slate-800 dark:text-white mb-2">{{ title }}</h3>
          <p class="text-sm text-center text-slate-500 dark:text-slate-400 mb-6">{{ message }}</p>
          <div class="flex gap-3">
            <button (click)="confirm.emit()" class="flex-1 bg-rose-600 hover:bg-rose-500 text-white py-3 rounded-xl font-bold text-sm transition-all">
              نعم، {{ confirmText }}
            </button>
            <button (click)="cancel.emit()" class="flex-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 py-3 rounded-xl font-bold text-sm transition-all">
              إلغاء
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class ConfirmModalComponent {
  @Input() visible = false;
  @Input() title = 'تأكيد';
  @Input() message = 'هل أنت متأكد؟';
  @Input() confirmText = 'حذف';
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  onBackdrop(e: Event): void { if (e.target === e.currentTarget) this.cancel.emit(); }
}