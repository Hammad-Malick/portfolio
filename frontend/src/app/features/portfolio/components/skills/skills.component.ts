import { Component, Input, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Skills } from '../../../../core/models/portfolio.model';
import { PortfolioService } from '../../../../core/services/portfolio.service';
import { AuthService } from '../../../../core/services/auth.service';
import { ToastService } from '../../../../core/services/toast.service';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import { StaggerChildrenDirective } from '../../../../shared/directives/stagger-children.directive';
import { SkillIconsService } from '../../../../shared/utils/skill-icons.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollRevealDirective, StaggerChildrenDirective],
  template: `
    <section id="skills" class="section-padding bg-dark-900">
      <div class="container-width">
        
        <div appScrollReveal>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Skills & Expertise
          </h2>
          <div class="w-20 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p class="text-gray-400 text-center max-w-2xl mx-auto mb-16">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>
        
        <div 
          appScrollReveal
          [revealDelay]="200"
          class="space-y-12">
          
          <!-- Frontend -->
          <div>
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-2xl font-bold text-white flex items-center gap-3">
                <span class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </span>
                Frontend Development
              </h3>
              @if (isEditMode()) {
                <button 
                  (click)="editCategory('frontend')"
                  class="text-primary-500 hover:text-primary-400 transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                  </svg>
                </button>
              }
            </div>
            <div 
              appStaggerChildren
              [staggerDelay]="50"
              class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              @for (skill of skills.frontend; track skill) {
                <div class="stagger-item card p-4 hover:bg-dark-800 hover:border-primary-600 transition-all group">
                  <div class="flex flex-col items-center text-center gap-2">
                    @if (getSkillIcon(skill); as icon) {
                      <i [class]="icon.iconClass + ' text-4xl ' + icon.color"></i>
                    } @else {
                      <div class="w-12 h-12 bg-primary-600/20 rounded-lg flex items-center justify-center">
                        <span class="text-2xl font-bold text-primary-500">{{skill.charAt(0)}}</span>
                      </div>
                    }
                    <span class="text-gray-300 font-medium text-sm">{{ skill }}</span>
                  </div>
                </div>
              }
            </div>
          </div>
          
          <!-- Backend -->
          <div>
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-2xl font-bold text-white flex items-center gap-3">
                <span class="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path>
                  </svg>
                </span>
                Backend Development
              </h3>
              @if (isEditMode()) {
                <button 
                  (click)="editCategory('backend')"
                  class="text-primary-500 hover:text-primary-400 transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                  </svg>
                </button>
              }
            </div>
            <div 
              appStaggerChildren
              [staggerDelay]="50"
              class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              @for (skill of skills.backend; track skill) {
                <div class="stagger-item card p-4 hover:bg-dark-800 hover:border-green-600 transition-all group">
                  <div class="flex flex-col items-center text-center gap-2">
                    @if (getSkillIcon(skill); as icon) {
                      <i [class]="icon.iconClass + ' text-4xl ' + icon.color"></i>
                    } @else {
                      <div class="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center">
                        <span class="text-2xl font-bold text-green-500">{{skill.charAt(0)}}</span>
                      </div>
                    }
                    <span class="text-gray-300 font-medium text-sm">{{ skill }}</span>
                  </div>
                </div>
              }
            </div>
          </div>
          
          <!-- Databases -->
          <div>
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-2xl font-bold text-white flex items-center gap-3">
                <span class="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path>
                  </svg>
                </span>
                Databases
              </h3>
              @if (isEditMode()) {
                <button 
                  (click)="editCategory('databases')"
                  class="text-primary-500 hover:text-primary-400 transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                  </svg>
                </button>
              }
            </div>
            <div 
              appStaggerChildren
              [staggerDelay]="50"
              class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              @for (skill of skills.databases; track skill) {
                <div class="stagger-item card p-4 hover:bg-dark-800 hover:border-purple-600 transition-all group">
                  <div class="flex flex-col items-center text-center gap-2">
                    @if (getSkillIcon(skill); as icon) {
                      <i [class]="icon.iconClass + ' text-4xl ' + icon.color"></i>
                    } @else {
                      <div class="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center">
                        <span class="text-2xl font-bold text-purple-500">{{skill.charAt(0)}}</span>
                      </div>
                    }
                    <span class="text-gray-300 font-medium text-sm">{{ skill }}</span>
                  </div>
                </div>
              }
            </div>
          </div>
          
          <!-- Tools & DevOps -->
          <div>
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-2xl font-bold text-white flex items-center gap-3">
                <span class="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.350 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.350a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.350 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.350a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </span>
                Tools & DevOps
              </h3>
              @if (isEditMode()) {
                <button 
                  (click)="editCategory('tools')"
                  class="text-primary-500 hover:text-primary-400 transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                  </svg>
                </button>
              }
            </div>
            <div 
              appStaggerChildren
              [staggerDelay]="50"
              class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              @for (skill of skills.tools; track skill) {
                <div class="stagger-item card p-4 hover:bg-dark-800 hover:border-orange-600 transition-all group">
                  <div class="flex flex-col items-center text-center gap-2">
                    @if (getSkillIcon(skill); as icon) {
                      <i [class]="icon.iconClass + ' text-4xl ' + icon.color"></i>
                    } @else {
                      <div class="w-12 h-12 bg-orange-600/20 rounded-lg flex items-center justify-center">
                        <span class="text-2xl font-bold text-orange-500">{{skill.charAt(0)}}</span>
                      </div>
                    }
                    <span class="text-gray-300 font-medium text-sm">{{ skill }}</span>
                  </div>
                </div>
              }
            </div>
          </div>
          
          <!-- Architecture & Patterns -->
          <div>
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-2xl font-bold text-white flex items-center gap-3">
                <span class="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                  </svg>
                </span>
                Architecture & Patterns
              </h3>
              @if (isEditMode()) {
                <button 
                  (click)="editCategory('architecture')"
                  class="text-primary-500 hover:text-primary-400 transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                  </svg>
                </button>
              }
            </div>
            <div 
              appStaggerChildren
              [staggerDelay]="50"
              class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              @for (skill of skills.architecture; track skill) {
                <div class="stagger-item card p-4 hover:bg-dark-800 hover:border-indigo-600 transition-all">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-indigo-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span class="text-xl font-bold text-indigo-500">{{skill.charAt(0)}}</span>
                    </div>
                    <span class="text-gray-300 font-medium text-sm">{{ skill }}</span>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
        
        <!-- Edit Modal -->
        @if (editingCategory()) {
          <div class="fixed inset-0 bg-black/80 z-40 flex items-center justify-center p-4 animate-fade-in" (click)="cancelEdit()">
            <div class="bg-dark-900 border border-dark-700 rounded-2xl shadow-2xl max-w-2xl w-full p-8 animate-scale-in" (click)="$event.stopPropagation()">
              <h3 class="text-2xl font-bold text-white mb-6 capitalize flex items-center gap-2">
                <svg class="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                </svg>
                Edit {{ editingCategory() }}
              </h3>
              <p class="text-gray-400 text-sm mb-4">Enter skills separated by commas</p>
              <textarea
                [(ngModel)]="editSkillsText"
                class="input w-full"
                rows="8"
                placeholder="e.g., Angular, React, TypeScript, JavaScript"
              ></textarea>
              <div class="flex gap-3 justify-end mt-6">
                <button (click)="cancelEdit()" class="btn-ghost">Cancel</button>
                <button (click)="saveSkills()" class="btn-primary">
                  <svg class="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        }
      </div>
    </section>
  `
})
export class SkillsComponent {
  @Input({ required: true }) skills!: Skills;
  
  isEditMode = computed(() => this.authService.isAuthenticated());
  editingCategory = signal<string | null>(null);
  editSkillsText = '';
  
  constructor(
    private portfolioService: PortfolioService,
    private authService: AuthService,
    private toastService: ToastService,
    private skillIconsService: SkillIconsService
  ) {}
  
  getSkillIcon(skillName: string) {
    return this.skillIconsService.getIcon(skillName);
  }
  
  editCategory(category: string): void {
    this.editingCategory.set(category);
    const skillsArray = (this.skills as any)[category] || [];
    this.editSkillsText = skillsArray.join(', ');
  }
  
  saveSkills(): void {
    const category = this.editingCategory();
    if (!category) return;
    
    const skillsArray = this.editSkillsText
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);
    
    const updates: any = {};
    updates[category] = skillsArray;
    
    this.portfolioService.updateSkills(updates).subscribe({
      next: () => {
        this.toastService.success('Skills updated successfully');
        this.editingCategory.set(null);
      },
      error: () => {
        this.toastService.error('Failed to update skills');
      }
    });
  }
  
  cancelEdit(): void {
    this.editingCategory.set(null);
    this.editSkillsText = '';
  }
}
