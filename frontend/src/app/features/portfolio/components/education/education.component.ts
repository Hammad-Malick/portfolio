import { Component, Input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EducationItem } from '../../../../core/models/portfolio.model';
import { AuthService } from '../../../../core/services/auth.service';
import { ToastService } from '../../../../core/services/toast.service';
import { PortfolioService } from '../../../../core/services/portfolio.service';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import { StaggerChildrenDirective } from '../../../../shared/directives/stagger-children.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollRevealDirective, StaggerChildrenDirective],
  template: `
    <section id="education" class="section-padding bg-dark-900">
      <div class="container-width">
        
        <div appScrollReveal>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Education & Certifications
          </h2>
          <div class="w-20 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p class="text-gray-400 text-center max-w-2xl mx-auto mb-16">
            Academic background and professional certifications
          </p>
        </div>
        
        <div 
          appScrollReveal
          [revealDelay]="200"
          appStaggerChildren
          [staggerDelay]="150"
          class="max-w-4xl mx-auto space-y-6">
          
          @for (edu of sortedEducation(); track edu.institution + edu.degree; let idx = $index) {
            <div class="stagger-item card p-6 hover:bg-dark-800 hover:border-primary-600 transition-all relative">
              <!-- Edit & Delete buttons -->
              @if (isEditMode()) {
                <div class="absolute top-4 right-4 flex gap-2">
                  <button 
                    (click)="editEducation(idx)"
                    class="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                    title="Edit">
                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                  </button>
                  <button 
                    (click)="deleteEducation(idx)"
                    class="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                    title="Delete">
                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                  </button>
                </div>
              }
              
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M12 14l9-5-9-5-9 5 9 5z"></path>
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path>
                  </svg>
                </div>
                <div class="flex-1">
                  <div class="flex flex-col md:flex-row md:items-start md:justify-between mb-2">
                    <div>
                      <h3 class="text-xl font-bold text-white mb-1">{{ edu.degree }}</h3>
                      <p class="text-lg text-primary-500 font-medium mb-1">{{ edu.institution }}</p>
                      <p class="text-gray-400">{{ edu.field }}</p>
                    </div>
                    <span class="text-gray-500 text-sm mt-2 md:mt-0 flex items-center gap-2">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                      </svg>
                      {{ formatDate(edu.startDate) }} - {{ formatDate(edu.endDate) }}
                    </span>
                  </div>
                </div>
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
                Add New Education
              </button>
            </div>
          }
        </div>
        
        <!-- Add/Edit Modal -->
        @if (showAddModal()) {
          <div class="fixed inset-0 bg-black/80 z-40 flex items-center justify-center p-4" (click)="closeAddModal()">
            <div class="bg-dark-900 border border-dark-700 rounded-2xl shadow-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto" (click)="$event.stopPropagation()">
              <h3 class="text-2xl font-bold text-white mb-6">{{ editingIndex() !== null ? 'Edit Education' : 'Add Education / Certification' }}</h3>
              
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Institution / Organization *</label>
                  <input type="text" [(ngModel)]="newEducation.institution" class="input" placeholder="e.g., Harvard University">
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Degree / Certification *</label>
                  <input type="text" [(ngModel)]="newEducation.degree" class="input" placeholder="e.g., Bachelor of Science">
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Field of Study *</label>
                  <input type="text" [(ngModel)]="newEducation.field" class="input" placeholder="e.g., Computer Science">
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Start Date *</label>
                    <input type="month" [(ngModel)]="newEducation.startDate" class="input">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">End Date *</label>
                    <input type="month" [(ngModel)]="newEducation.endDate" class="input">
                  </div>
                </div>
              </div>
              
              <div class="flex gap-3 justify-end mt-6">
                <button (click)="closeAddModal()" class="btn-ghost">Cancel</button>
                <button (click)="saveNewEducation()" class="btn-primary">
                  <svg class="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  {{ editingIndex() !== null ? 'Save Changes' : 'Add Education' }}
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
                <h3 class="text-xl font-bold text-white mb-2">Delete Education?</h3>
                <p class="text-gray-400 mb-6">This action cannot be undone. Are you sure you want to delete this education record?</p>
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
export class EducationComponent {
  @Input({ required: true }) education!: EducationItem[];
  
  isEditMode = computed(() => this.authService.isAuthenticated());
  showAddModal = signal(false);
  showDeleteModal = signal(false);
  editingIndex = signal<number | null>(null);
  deletingIndex = signal<number | null>(null);
  
  newEducation = {
    institution: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
    order: 0
  };
  
  constructor(
    private authService: AuthService,
    private toastService: ToastService,
    private portfolioService: PortfolioService
  ) {}
  
  sortedEducation = computed(() => {
    return [...this.education].sort((a, b) => a.order - b.order);
  });
  
  formatDate(date: string | Date): string {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }
  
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
    this.newEducation = {
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      order: this.education.length + 1
    };
  }
  
  editEducation(index: number): void {
    const edu = this.sortedEducation()[index];
    this.editingIndex.set(index);
    this.newEducation = {
      institution: edu.institution,
      degree: edu.degree,
      field: edu.field,
      startDate: this.formatDateForInput(edu.startDate),
      endDate: this.formatDateForInput(edu.endDate),
      order: edu.order
    };
    this.showAddModal.set(true);
  }
  
  deleteEducation(index: number): void {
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
    const eduToDelete = this.sortedEducation()[index];
    const newEdu = this.education.filter(
      e => !(e.institution === eduToDelete.institution && e.degree === eduToDelete.degree)
    );
    this.portfolioService.updateEducation(newEdu).subscribe({
      next: () => {
        this.toastService.success('Education deleted!');
        this.closeDeleteModal();
      },
      error: () => {
        this.toastService.error('Failed to delete education');
        this.closeDeleteModal();
      },
    });
  }
  
  formatDateForInput(date: string | Date): string {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  }
  
  saveNewEducation(): void {
    if (!this.newEducation.institution || !this.newEducation.degree ||
        !this.newEducation.field || !this.newEducation.startDate || !this.newEducation.endDate) {
      this.toastService.error('Please fill in all required fields');
      return;
    }
    const isEditing = this.editingIndex() !== null;
    const newItem: EducationItem = {
      ...this.newEducation,
      startDate: new Date(this.newEducation.startDate) as any,
      endDate: new Date(this.newEducation.endDate) as any,
    };

    let newArray: EducationItem[];
    if (isEditing) {
      const eduToUpdate = this.sortedEducation()[this.editingIndex()!];
      newArray = this.education.map(e =>
        e.institution === eduToUpdate.institution && e.degree === eduToUpdate.degree ? newItem : e
      );
    } else {
      newArray = [...this.education, newItem];
    }

    this.portfolioService.updateEducation(newArray).subscribe({
      next: () => {
        this.toastService.success(isEditing ? 'Education updated!' : 'Education added!');
        this.closeAddModal();
      },
      error: () => this.toastService.error('Failed to save education'),
    });
  }
}
