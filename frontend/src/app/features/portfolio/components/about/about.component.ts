import { Component, Input, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { About } from '../../../../core/models/portfolio.model';
import { PortfolioService } from '../../../../core/services/portfolio.service';
import { AuthService } from '../../../../core/services/auth.service';
import { ToastService } from '../../../../core/services/toast.service';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import { EditableDirective } from '../../../../shared/directives/editable.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollRevealDirective, EditableDirective],
  template: `
    <section id="about" class="section-padding bg-dark-950">
      <div class="container-width">
        
        <div appScrollReveal>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            About Me
          </h2>
          <div class="w-20 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p class="text-gray-400 text-center max-w-2xl mx-auto mb-12">
            Get to know me better
          </p>
        </div>
        
        <div 
          appScrollReveal
          [revealDelay]="200"
          class="max-w-4xl mx-auto">
          <div
            [appEditable]="isEditMode()"
            (editClick)="startEditing()"
            class="text-lg text-gray-300 leading-relaxed card p-8">
            
            @if (isEditing()) {
              <div class="space-y-4">
                <textarea
                  [(ngModel)]="editContent"
                  class="input w-full"
                  rows="8"
                  autofocus
                ></textarea>
                <div class="flex gap-3 justify-end">
                  <button 
                    (click)="cancelEdit()"
                    class="btn-ghost">
                    Cancel
                  </button>
                  <button 
                    (click)="save()"
                    class="btn-primary">
                    <svg class="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    Save Changes
                  </button>
                </div>
              </div>
            } @else {
              <p class="whitespace-pre-wrap">{{ about.content }}</p>
            }
          </div>
        </div>
        
      </div>
    </section>
  `
})
export class AboutComponent {
  @Input({ required: true }) about!: About;
  
  isEditMode = computed(() => this.authService.isAuthenticated());
  isEditing = signal(false);
  editContent = '';
  
  constructor(
    private portfolioService: PortfolioService,
    private authService: AuthService,
    private toastService: ToastService
  ) {}
  
  startEditing(): void {
    this.isEditing.set(true);
    this.editContent = this.about.content;
  }
  
  save(): void {
    this.portfolioService.updateAbout({ content: this.editContent }).subscribe({
      next: () => {
        this.toastService.success('About section updated');
        this.isEditing.set(false);
      },
      error: () => {
        this.toastService.error('Failed to update about section');
      }
    });
  }
  
  cancelEdit(): void {
    this.isEditing.set(false);
    this.editContent = '';
  }
}
