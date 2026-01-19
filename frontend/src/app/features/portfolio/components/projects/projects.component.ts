import { Component, Input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectItem } from '../../../../core/models/portfolio.model';
import { AuthService } from '../../../../core/services/auth.service';
import { ToastService } from '../../../../core/services/toast.service';
import { PortfolioService } from '../../../../core/services/portfolio.service';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import { StaggerChildrenDirective } from '../../../../shared/directives/stagger-children.directive';
import { HoverLiftDirective } from '../../../../shared/directives/hover-lift.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollRevealDirective, StaggerChildrenDirective, HoverLiftDirective],
  template: `
    <section id="projects" class="section-padding bg-dark-950">
      <div class="container-width">
        
        <div appScrollReveal>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Featured Projects
          </h2>
          <div class="w-20 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p class="text-gray-400 text-center max-w-2xl mx-auto mb-16">
            Showcasing my best work and technical solutions
          </p>
        </div>
        
        <div 
          appScrollReveal
          [revealDelay]="200"
          appStaggerChildren
          [staggerDelay]="150"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          @for (project of sortedProjects(); track project.name; let idx = $index) {
            <div class="stagger-item card p-6 flex flex-col hover:bg-dark-800 hover:border-primary-600 group relative" appHoverLift>
              <!-- Edit & Delete buttons -->
              @if (isEditMode()) {
                <div class="absolute top-4 right-4 flex gap-2 z-10">
                  <button 
                    (click)="editProject(idx)"
                    class="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                    title="Edit">
                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                  </button>
                  <button 
                    (click)="deleteProject(idx)"
                    class="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                    title="Delete">
                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                  </button>
                </div>
              }
              
              <div class="flex items-start justify-between mb-3">
                <h3 class="text-xl font-bold text-white group-hover:text-primary-500 transition-colors">
                  {{ project.name }}
                </h3>
                <svg class="w-6 h-6 text-gray-600 group-hover:text-primary-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                </svg>
              </div>
              
              <p class="text-gray-400 mb-4 flex-grow leading-relaxed">
                {{ project.description }}
              </p>
              
              <div class="flex flex-wrap gap-2 mb-4">
                @for (tech of project.techStack; track tech) {
                  <span class="px-3 py-1 bg-dark-800 text-gray-300 border border-dark-700 rounded-full text-xs font-medium hover:border-primary-600 transition-colors">
                    {{ tech }}
                  </span>
                }
              </div>
              
              <div class="flex gap-4 pt-4 border-t border-dark-800">
                @if (project.demoUrl) {
                  <a 
                    [href]="project.demoUrl" 
                    target="_blank"
                    class="text-primary-500 hover:text-primary-400 font-medium text-sm flex items-center gap-2 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                    </svg>
                    Live Demo
                  </a>
                }
                @if (project.githubUrl) {
                  <a 
                    [href]="project.githubUrl" 
                    target="_blank"
                    class="text-gray-400 hover:text-white font-medium text-sm flex items-center gap-2 transition-colors">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    View Code
                  </a>
                }
              </div>
            </div>
          }
          
          <!-- Add New Button -->
          @if (isEditMode()) {
            <div class="text-center mt-8">
              <button 
                (click)="openAddModal()"
                class="btn-primary inline-flex items-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                </svg>
                Add New Project
              </button>
            </div>
          }
        </div>
        
        <!-- Add/Edit Modal -->
        @if (showAddModal()) {
          <div class="fixed inset-0 bg-black/80 z-40 flex items-center justify-center p-4" (click)="closeAddModal()">
            <div class="bg-dark-900 border border-dark-700 rounded-2xl shadow-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto" (click)="$event.stopPropagation()">
              <h3 class="text-2xl font-bold text-white mb-6">{{ editingIndex() !== null ? 'Edit Project' : 'Add New Project' }}</h3>
              
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Project Name *</label>
                  <input type="text" [(ngModel)]="newProject.name" class="input" placeholder="e.g., E-Commerce Platform">
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Description *</label>
                  <textarea 
                    [(ngModel)]="newProject.description"
                    class="input" 
                    rows="4"
                    placeholder="Describe your project..."></textarea>
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Tech Stack (comma-separated) *</label>
                  <input 
                    type="text" 
                    [(ngModel)]="techStackText"
                    class="input" 
                    placeholder="e.g., Angular, NestJS, MongoDB, AWS">
                  <p class="text-xs text-gray-500 mt-1">Separate each technology with a comma</p>
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Demo URL (optional)</label>
                  <input type="url" [(ngModel)]="newProject.demoUrl" class="input" placeholder="https://demo.example.com">
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">GitHub URL (optional)</label>
                  <input type="url" [(ngModel)]="newProject.githubUrl" class="input" placeholder="https://github.com/username/repo">
                </div>
              </div>
              
              <div class="flex gap-3 justify-end mt-6">
                <button (click)="closeAddModal()" class="btn-ghost">Cancel</button>
                <button (click)="saveNewProject()" class="btn-primary">
                  <svg class="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  {{ editingIndex() !== null ? 'Save Changes' : 'Add Project' }}
                </button>
              </div>
            </div>
          </div>
        }
        
        <!-- Delete Confirmation Modal -->
        @if (showDeleteModal()) {
          <div class="fixed inset-0 bg-black/80 z-40 flex items-center justify-center p-4" (click)="closeDeleteModal()">
            <div class="bg-dark-900 border border-dark-700 rounded-2xl shadow-2xl max-w-md w-full p-8" (click)="$event.stopPropagation()">
              <div class="text-center">
                <div class="w-16 h-16 bg-red-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                  </svg>
                </div>
                <h3 class="text-xl font-bold text-white mb-2">Delete Project?</h3>
                <p class="text-gray-400 mb-6">This action cannot be undone. Are you sure you want to delete this project?</p>
                <div class="flex gap-3 justify-center">
                  <button (click)="closeDeleteModal()" class="btn-ghost">Cancel</button>
                  <button (click)="confirmDelete()" class="btn bg-red-600 hover:bg-red-700 text-white">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
    </section>
  `
})
export class ProjectsComponent {
  @Input({ required: true }) projects!: ProjectItem[];
  
  isEditMode = computed(() => this.authService.isAuthenticated());
  showAddModal = signal(false);
  showDeleteModal = signal(false);
  editingIndex = signal<number | null>(null);
  deletingIndex = signal<number | null>(null);
  techStackText = '';
  
  newProject = {
    name: '',
    description: '',
    techStack: [] as string[],
    demoUrl: '',
    githubUrl: '',
    order: 0
  };
  
  constructor(
    private authService: AuthService,
    private toastService: ToastService,
    private portfolioService: PortfolioService
  ) {}
  
  sortedProjects = computed(() => {
    return [...this.projects].sort((a, b) => a.order - b.order);
  });
  
  openAddModal(): void {
    this.editingIndex.set(null);
    this.showAddModal.set(true);
    this.resetForm();
  }
  
  closeAddModal(): void {
    this.showAddModal.set(false);
    this.editingIndex.set(null);
    this.resetForm();
  }
  
  resetForm(): void {
    this.newProject = {
      name: '',
      description: '',
      techStack: [],
      demoUrl: '',
      githubUrl: '',
      order: this.projects.length + 1
    };
    this.techStackText = '';
  }
  
  editProject(index: number): void {
    const project = this.sortedProjects()[index];
    this.editingIndex.set(index);
    this.newProject = {
      name: project.name,
      description: project.description,
      techStack: [...project.techStack],
      demoUrl: project.demoUrl || '',
      githubUrl: project.githubUrl || '',
      order: project.order
    };
    this.techStackText = project.techStack.join(', ');
    this.showAddModal.set(true);
  }
  
  deleteProject(index: number): void {
    this.deletingIndex.set(index);
    this.showDeleteModal.set(true);
  }
  
  closeDeleteModal(): void {
    this.showDeleteModal.set(false);
    this.deletingIndex.set(null);
  }
  
  confirmDelete(): void {
    const index = this.deletingIndex();
    if (index === null) {
      this.closeDeleteModal();
      return;
    }
    const projectToDelete = this.sortedProjects()[index];
    const newProjects = this.projects.filter(
      p => !(p.name === projectToDelete.name && p.description === projectToDelete.description)
    );
    this.portfolioService.updateProjects(newProjects).subscribe({
      next: () => {
        this.toastService.success('Project deleted!');
        this.closeDeleteModal();
      },
      error: () => {
        this.toastService.error('Failed to delete project');
        this.closeDeleteModal();
      },
    });
  }
  
  saveNewProject(): void {
    // Validate
    if (!this.newProject.name || !this.newProject.description || !this.techStackText) {
      this.toastService.error('Please fill in all required fields');
      return;
    }
    
    // Parse tech stack
    const techStack = this.techStackText
      .split(',')
      .map(tech => tech.trim())
      .filter(tech => tech.length > 0);
    
    if (techStack.length === 0) {
      this.toastService.error('Please add at least one technology');
      return;
    }
    
    this.newProject.techStack = techStack;
    const isEditing = this.editingIndex() !== null;
    const newItem = { ...this.newProject };

    let newArray: ProjectItem[];
    if (isEditing) {
      const projectToUpdate = this.sortedProjects()[this.editingIndex()!];
      newArray = this.projects.map(p =>
        p.name === projectToUpdate.name && p.description === projectToUpdate.description ? newItem : p
      );
    } else {
      newArray = [...this.projects, newItem];
    }

    this.portfolioService.updateProjects(newArray).subscribe({
      next: () => {
        this.toastService.success(isEditing ? 'Project updated!' : 'Project added!');
        this.closeAddModal();
      },
      error: () => this.toastService.error('Failed to save project'),
    });
  }
}
