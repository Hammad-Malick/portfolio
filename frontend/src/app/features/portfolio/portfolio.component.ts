import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';
import { AuthService } from '../../core/services/auth.service';
import { Portfolio } from '../../core/models/portfolio.model';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { EducationComponent } from './components/education/education.component';
import { ContactComponent } from './components/contact/contact.component';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    EducationComponent,
    ContactComponent
  ],
  template: `
    @if (isLoading()) {
      <div class="min-h-screen flex items-center justify-center">
        <div class="text-center">
          <svg class="animate-spin h-12 w-12 text-gray-900 mx-auto mb-4" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p class="text-gray-600">Loading portfolio...</p>
        </div>
      </div>
    } @else if (portfolio()) {
      <app-hero [hero]="portfolio()!.hero" />
      <app-about [about]="portfolio()!.about" />
      <app-skills [skills]="portfolio()!.skills" />
      <app-experience [experience]="portfolio()!.experience" />
      <app-projects [projects]="portfolio()!.projects" />
      <app-education [education]="portfolio()!.education" />
      <app-contact [contact]="portfolio()!.contact" />
    } @else {
      <div class="min-h-screen flex items-center justify-center">
        <div class="text-center">
          <p class="text-red-600 text-xl mb-4">Failed to load portfolio</p>
          <button (click)="loadPortfolio()" class="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    }
  `
})
export class PortfolioComponent implements OnInit {
  portfolio = computed(() => this.portfolioService.portfolio());
  isLoading = computed(() => this.portfolioService.isLoading());
  
  constructor(
    private portfolioService: PortfolioService,
    private authService: AuthService
  ) {}
  
  ngOnInit(): void {
    this.loadPortfolio();
  }
  
  loadPortfolio(): void {
    this.portfolioService.getPortfolio().subscribe({
      error: (error) => {
        console.error('Failed to load portfolio:', error);
      }
    });
  }
}
