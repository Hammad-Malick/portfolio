import { Component, Input, signal, computed, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Hero } from '../../../../core/models/portfolio.model';
import { PortfolioService } from '../../../../core/services/portfolio.service';
import { AuthService } from '../../../../core/services/auth.service';
import { ToastService } from '../../../../core/services/toast.service';
import { EditableDirective } from '../../../../shared/directives/editable.directive';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import { TypingAnimationDirective } from '../../../../shared/directives/typing-animation.directive';
import { MultiTypingDirective } from '../../../../shared/directives/multi-typing.directive';
import { ImageUploadComponent } from '../../../../shared/components/image-upload/image-upload.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, FormsModule, EditableDirective, ScrollRevealDirective, TypingAnimationDirective, MultiTypingDirective, ImageUploadComponent],
  template: `
    <section class="min-h-screen flex items-center section-padding bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950 relative overflow-hidden">
      <!-- Background decoration -->
      <div class="absolute top-1/4 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl"></div>
      <div class="absolute bottom-1/4 left-0 w-96 h-96 bg-green-600/10 rounded-full blur-3xl"></div>
      
      <div class="container-width relative z-10">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          
          <!-- Left Content -->
          <div class="space-y-8">
            <!-- Tagline -->
            <div 
              appScrollReveal
              class="flex items-center gap-2">
              <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <p class="text-green-400 text-sm font-medium uppercase tracking-wider">
                Crafting Digital Excellence
              </p>
            </div>
            
            <!-- Name & Title -->
            <div appScrollReveal [revealDelay]="100" class="space-y-4">
              @if (isEditMode() && editingField() === 'name') {
                <input
                  type="text"
                  [(ngModel)]="editData.name"
                  (blur)="saveField('name')"
                  (keydown.enter)="saveField('name')"
                  (keydown.escape)="cancelEditing()"
                  class="input text-5xl md:text-7xl font-bold"
                  autofocus
                />
              } @else {
                <h1 
                  [appEditable]="isEditMode()"
                  (editClick)="startEditing('name')"
                  class="text-5xl md:text-7xl font-bold text-white leading-tight">
                  I'm 
                  <span class="text-green-400">{{ getFirstName() }},</span>
                  <br>
                  {{ getRestOfName() }}
                </h1>
              }
              
              @if (isEditMode() && editingField() === 'title') {
                <input
                  type="text"
                  [(ngModel)]="editData.title"
                  (blur)="saveField('title')"
                  (keydown.enter)="saveField('title')"
                  (keydown.escape)="cancelEditing()"
                  class="input text-2xl md:text-3xl"
                  autofocus
                />
              } @else {
                <div class="text-2xl md:text-3xl text-gray-400 font-light">
                  <span
                    [appEditable]="isEditMode()"
                    (editClick)="startEditing('title')"
                    [appMultiTyping]="typingTexts"
                    [typingSpeed]="80"
                    [deletingSpeed]="50"
                    [pauseDuration]="2500"
                    [startDelay]="1200"
                    class="inline-block min-w-[300px]">
                  </span>
                </div>
              }
            </div>
            
            <!-- Description -->
            <div appScrollReveal [revealDelay]="200">
              @if (isEditMode() && editingField() === 'summary') {
                <textarea
                  [(ngModel)]="editData.summary"
                  (blur)="saveField('summary')"
                  (keydown.escape)="cancelEditing()"
                  class="input"
                  rows="4"
                  autofocus
                ></textarea>
              } @else {
                <p 
                  [appEditable]="isEditMode()"
                  (editClick)="startEditing('summary')"
                  class="text-lg text-gray-400 max-w-xl leading-relaxed">
                  {{ hero.summary }}
                </p>
              }
            </div>
            
            <!-- CTA Buttons -->
            <div 
              appScrollReveal
              [revealDelay]="300"
              class="flex flex-wrap gap-4">
              <a href="#contact" class="btn-primary flex items-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
                Get Started
              </a>
              <!-- <a href="#projects" class="btn-secondary flex items-center gap-2">
                <svg class="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polygon fill="white" points="10,8 16,12 10,16"></polygon>
                </svg>
                Watch Intro
              </a> -->
            </div>
          </div>
          
          <!-- Right Content - Photo with badges -->
          <div 
            appScrollReveal
            [revealDelay]="400"
            class="relative hidden lg:flex justify-center items-center">
            
            <!-- Decorative blob background -->
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="w-96 h-96 bg-gradient-to-br from-green-600/20 to-primary-600/20 rounded-full blur-3xl"></div>
            </div>
            
            <!-- Profile photo with upload -->
            <app-image-upload
              #imageUpload
              [imageUrl]="hero.imageUrl"
              (imageSelected)="onImageUploaded($event)">
            </app-image-upload>
            
            <!-- Years Experience Badge -->
            <div class="absolute top-8 right-8 bg-white rounded-2xl p-6 shadow-2xl animate-float">
              <div class="text-center">
                <div class="text-4xl font-bold text-dark-900 mb-1">4+</div>
                <div class="text-sm text-gray-600">Years<br>Experience</div>
              </div>
            </div>
            
            <!-- Real Customer Badge -->
            <!-- <div class="absolute bottom-12 left-8 bg-white rounded-2xl p-4 shadow-2xl">
              <div class="text-sm text-gray-600 mb-2">Real Customer</div>
              <div class="flex items-center gap-2">
                <div class="flex -space-x-2">
                  <div class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
                  <div class="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white"></div>
                  <div class="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 border-2 border-white"></div>
                  <div class="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-white"></div>
                </div>
                <button class="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white hover:bg-green-600 transition-colors">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                  </svg>
                </button>
              </div>
            </div> -->
          </div>
        </div>
        
        <!-- Scroll Indicator -->
        <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden lg:block">
          <a href="#about" class="inline-block">
            <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }
    
    .animate-float {
      animation: float 3s ease-in-out infinite;
    }
  `]
})
export class HeroComponent implements AfterViewInit {
  @ViewChild('imageUpload') set imageUpload(ref: ImageUploadComponent) {
    if (ref) {
      this.imageUploadRef = ref;
      ref.setShowUpload(this.authService.isAuthenticated());
    }
  }
  @Input({ required: true }) hero!: Hero;
  
  isEditMode = computed(() => {
    const isAuth = this.authService.isAuthenticated();
    // Update image upload visibility when auth state changes
    setTimeout(() => {
      if (this.imageUploadRef) {
        this.imageUploadRef.setShowUpload(isAuth);
      }
    });
    return isAuth;
  });
  
  editingField = signal<string | null>(null);
  editData = {
    name: '',
    title: '',
    summary: '',
  };
  
  imageUploadRef: any;
  
  // Multiple texts for typing animation
  typingTexts = [
    'Software Engineer',
    'Senior Web Developer',
    'Angular Specialist',
    'Full-Stack Developer',
    'UI/UX Enthusiast',
    'Problem Solver'
  ];
  
  constructor(
    private portfolioService: PortfolioService,
    private authService: AuthService,
    private toastService: ToastService
  ) {}
  
  ngAfterViewInit() {
    // Enable upload in edit mode
    if (this.imageUploadRef) {
      this.imageUploadRef.setShowUpload(this.isEditMode());
    }
  }
  
  onImageUploaded(base64Image: string): void {
    this.portfolioService.updateHero({ imageUrl: base64Image }).subscribe({
      next: () => {
        this.toastService.success('Image uploaded!');
        this.imageUploadRef?.clearPending?.();
      },
      error: () => this.toastService.error('Failed to upload image'),
    });
  }
  
  getFirstName(): string {
    return this.hero.name.split(' ')[0];
  }
  
  getRestOfName(): string {
    const parts = this.hero.name.split(' ');
    return parts.slice(1).join(' ');
  }
  
  startEditing(field: string): void {
    this.editingField.set(field);
    this.editData = {
      name: this.hero.name,
      title: this.hero.title,
      summary: this.hero.summary,
    };
  }
  
  saveField(field: string): void {
    if (!this.editingField()) return;
    
    const updates: any = {};
    updates[field] = (this.editData as any)[field];
    
    this.portfolioService.updateHero(updates).subscribe({
      next: () => {
        this.toastService.success('Updated successfully');
        this.editingField.set(null);
      },
      error: () => {
        this.toastService.error('Failed to update');
      }
    });
  }
  
  cancelEditing(): void {
    this.editingField.set(null);
  }
}
