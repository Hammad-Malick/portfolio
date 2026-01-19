import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed bottom-6 right-6 z-50 space-y-3">
      @for (toast of toasts(); track toast.id) {
        <div 
          [class]="getToastClass(toast.type)"
          class="animate-slide-up shadow-2xl">
          <div class="flex items-center gap-3">
            <div class="flex-shrink-0">
              @if (toast.type === 'success') {
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
              } @else if (toast.type === 'error') {
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              } @else {
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              }
            </div>
            <p class="flex-1 text-sm font-medium">{{ toast.message }}</p>
            <button 
              (click)="close(toast.id)"
              class="flex-shrink-0 hover:opacity-75 transition-opacity">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
        </div>
      }
    </div>
  `
})
export class ToastComponent {
  toasts = computed(() => this.toastService.toasts());
  
  constructor(private toastService: ToastService) {}
  
  getToastClass(type: string): string {
    const baseClasses = 'px-6 py-4 rounded-lg text-white max-w-md';
    
    switch (type) {
      case 'success':
        return `${baseClasses} bg-green-600`;
      case 'error':
        return `${baseClasses} bg-red-600`;
      default:
        return `${baseClasses} bg-gray-900`;
    }
  }
  
  close(id: string): void {
    this.toastService.remove(id);
  }
}
