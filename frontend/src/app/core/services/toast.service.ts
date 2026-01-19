import { Injectable, signal } from '@angular/core';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
  duration?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  toasts = signal<Toast[]>([]);
  
  private idCounter = 0;
  
  show(message: string, type: 'success' | 'error' | 'info' = 'info', duration = 3000): void {
    const id = `toast-${++this.idCounter}`;
    const toast: Toast = { id, message, type, duration };
    
    this.toasts.update(toasts => [...toasts, toast]);
    
    if (duration > 0) {
      setTimeout(() => this.remove(id), duration);
    }
  }
  
  success(message: string, duration = 3000): void {
    this.show(message, 'success', duration);
  }
  
  error(message: string, duration = 4000): void {
    this.show(message, 'error', duration);
  }
  
  info(message: string, duration = 3000): void {
    this.show(message, 'info', duration);
  }
  
  remove(id: string): void {
    this.toasts.update(toasts => toasts.filter(t => t.id !== id));
  }
  
  clear(): void {
    this.toasts.set([]);
  }
}
