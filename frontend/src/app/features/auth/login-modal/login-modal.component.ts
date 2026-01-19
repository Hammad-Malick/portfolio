import { Component, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-login-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- Backdrop -->
    <div 
      class="fixed inset-0 bg-black/80 z-40 animate-fade-in"
      (click)="close()">
    </div>
    
    <!-- Modal -->
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        class="bg-dark-900 border border-dark-700 rounded-2xl shadow-2xl max-w-md w-full p-8 animate-scale-in"
        (click)="$event.stopPropagation()">
        
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="text-2xl font-bold text-white mb-1">Admin Login</h2>
            <p class="text-gray-400 text-sm">Enter your credentials to edit the portfolio</p>
          </div>
          <button 
            (click)="close()"
            class="text-gray-400 hover:text-white transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        <!-- Form -->
        <form (ngSubmit)="onSubmit()" class="space-y-5 mt-6">
          <div>
            <label for="email" class="block text-sm font-medium text-gray-300 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              [(ngModel)]="email"
              required
              class="input"
              placeholder="admin@portfolio.com"
              [disabled]="isLoading()"
            />
          </div>
          
          <div>
            <label for="password" class="block text-sm font-medium text-gray-300 mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              [(ngModel)]="password"
              required
              class="input"
              placeholder="••••••••"
              [disabled]="isLoading()"
            />
          </div>
          
          @if (errorMessage()) {
            <div class="text-red-600 text-sm bg-red-50 px-4 py-3 rounded-lg">
              {{ errorMessage() }}
            </div>
          }
          
          <div class="flex gap-3 pt-4">
            <button
              type="button"
              (click)="close()"
              class="btn-secondary flex-1"
              [disabled]="isLoading()">
              Cancel
            </button>
            <button
              type="submit"
              class="btn-primary flex-1 flex items-center justify-center"
              [disabled]="isLoading()">
              @if (isLoading()) {
                <svg class="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              } @else {
                Login
              }
            </button>
          </div>
        </form>
        
        <!-- Info -->
        <div class="mt-6 p-4 bg-dark-800 border border-dark-700 rounded-lg">
          <p class="text-center text-xs text-gray-400">
            <svg class="w-4 h-4 inline-block mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            Default: admin&#64;portfolio.com / Admin&#64;123456
          </p>
        </div>
      </div>
    </div>
  `
})
export class LoginModalComponent {
  @Output() closeModal = new EventEmitter<void>();
  @Output() loginSuccess = new EventEmitter<void>();
  
  email = '';
  password = '';
  isLoading = signal(false);
  errorMessage = signal('');
  
  constructor(
    private authService: AuthService,
    private toastService: ToastService
  ) {}
  
  onSubmit(): void {
    if (!this.email || !this.password) {
      this.errorMessage.set('Please fill in all fields');
      return;
    }
    
    this.isLoading.set(true);
    this.errorMessage.set('');
    
    this.authService.login({ email: this.email, password: this.password })
      .subscribe({
        next: () => {
          this.isLoading.set(false);
          this.toastService.success('Login successful! Edit mode enabled.');
          this.loginSuccess.emit();
          this.close();
        },
        error: (error) => {
          this.isLoading.set(false);
          const message = error.error?.message || 'Invalid credentials';
          this.errorMessage.set(message);
          this.toastService.error(message);
        }
      });
  }
  
  close(): void {
    this.closeModal.emit();
  }
}
