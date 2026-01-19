import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { LoginModalComponent } from '../../../features/auth/login-modal/login-modal.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, LoginModalComponent],
  template: `
    <header class="fixed top-0 left-0 right-0 bg-dark-950/95 backdrop-blur-md border-b border-dark-800 z-30">
      <nav class="container-width py-4 flex items-center justify-between">
        
        <!-- Logo/Name -->
        <a href="#" class="text-xl font-bold text-white hover:text-primary-500 transition-colors flex items-center gap-2">
          <span class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold">HM</span>
          </span>
          <span class="hidden sm:inline">Hammad Malick</span>
        </a>
        
        <!-- Navigation Links -->
        <div class="hidden md:flex items-center gap-8">
          <a href="#about" class="text-gray-400 hover:text-white transition-colors">About</a>
          <a href="#skills" class="text-gray-400 hover:text-white transition-colors">Skills</a>
          <a href="#experience" class="text-gray-400 hover:text-white transition-colors">Experience</a>
          <a href="#projects" class="text-gray-400 hover:text-white transition-colors">Projects</a>
          <a href="#contact" class="text-gray-400 hover:text-white transition-colors">Contact</a>
        </div>
        
        <!-- Auth Button -->
        <div>
          @if (isAuthenticated()) {
            <div class="flex items-center gap-4">
              <span class="text-sm text-primary-500 flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                </svg>
                Edit Mode
              </span>
              <button 
                (click)="logout()"
                class="btn-ghost text-sm">
                Logout
              </button>
            </div>
          } @else {
            <button 
              (click)="openLoginModal()"
              class="btn-primary text-sm">
              <svg class="w-4 h-4 inline-block mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
              Admin
            </button>
          }
        </div>
      </nav>
    </header>
    
    <!-- Login Modal -->
    @if (showLoginModal()) {
      <app-login-modal 
        (closeModal)="closeLoginModal()"
        (loginSuccess)="onLoginSuccess()" />
    }
  `
})
export class HeaderComponent {
  isAuthenticated = computed(() => this.authService.isAuthenticated());
  showLoginModal = signal(false);
  
  constructor(private authService: AuthService) {}
  
  openLoginModal(): void {
    this.showLoginModal.set(true);
  }
  
  closeLoginModal(): void {
    this.showLoginModal.set(false);
  }
  
  onLoginSuccess(): void {
    this.closeLoginModal();
  }
  
  logout(): void {
    this.authService.logout();
    window.location.reload(); // Reload to reset edit mode
  }
}
