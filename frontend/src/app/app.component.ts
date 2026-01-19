import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './shared/components/header/header.component';
import { PortfolioComponent } from './features/portfolio/portfolio.component';
import { ToastComponent } from './shared/components/toast/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    PortfolioComponent,
    ToastComponent
  ],
  template: `
    <div class="min-h-screen">
      <app-header />
      
      <!-- Main Content (with padding for fixed header) -->
      <main class="pt-16">
        <app-portfolio />
      </main>
      
      <!-- Toast Notifications -->
      <app-toast />
    </div>
  `
})
export class AppComponent {}
