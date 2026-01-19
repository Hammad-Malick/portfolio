import { Component, Input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExperienceItem } from '../../../../core/models/portfolio.model';
import { AuthService } from '../../../../core/services/auth.service';
import { ToastService } from '../../../../core/services/toast.service';
import { PortfolioService } from '../../../../core/services/portfolio.service';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import { StaggerChildrenDirective } from '../../../../shared/directives/stagger-children.directive';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollRevealDirective, StaggerChildrenDirective],
  template: `
    <section id="experience" class="section-padding bg-dark-900">
      <div class="container-width">
        
        <div appScrollReveal>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Work Experience
          </h2>
          <div class="w-20 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p class="text-gray-400 text-center max-w-2xl mx-auto mb-16">
            My professional journey and achievements
          </p>
        </div>
        
        <div 
          appScrollReveal
          [revealDelay]="200"
          appStaggerChildren
          [staggerDelay]="150"
          class="max-w-4xl mx-auto space-y-8">
          
          @for (exp of sortedExperience(); track exp.company + exp.role; let idx = $index) {
            <div class="stagger-item card p-8 hover:bg-dark-800 hover:border-primary-600 transition-all relative">
              <!-- Timeline dot -->
              <div class="absolute -left-4 top-8 w-8 h-8 bg-primary-600 rounded-full border-4 border-dark-900 hidden lg:block"></div>
              
              <!-- Edit & Delete buttons -->
              @if (isEditMode()) {
                <div class="absolute top-4 right-4 flex gap-2">
                  <button 
                    (click)="editExperience(idx)"
                    class="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                    title="Edit">
                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                  </button>
                  <button 
                    (click)="deleteExperience(idx)"
                    class="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                    title="Delete">
                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                  </button>
                </div>
              }
              
              <div class="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div class="flex-1">
                  <h3 class="text-2xl font-bold text-white mb-1">{{ exp.role }}</h3>
                  <p class="text-xl text-primary-500 font-medium">{{ exp.company }}</p>
                </div>
                <div class="flex items-center gap-2 text-gray-400 mt-2 md:mt-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  <span class="text-sm">{{ formatDate(exp.startDate) }} - {{ exp.endDate ? formatDate(exp.endDate) : 'Present' }}</span>
                </div>
              </div>
              
              <ul class="space-y-3 mt-6">
                @for (achievement of exp.achievements; track achievement) {
                  <li class="flex items-start gap-3">
                    <svg class="w-5 h-5 text-primary-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <span class="text-gray-300">{{ achievement }}</span>
                  </li>
                }
              </ul>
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
                Add New Experience
              </button>
            </div>
          }
        </div>
        
        <!-- Add/Edit Modal -->
        @if (showAddModal()) {
          <div class="fixed inset-0 bg-black/80 z-40 flex items-center justify-center p-4" (click)="closeAddModal()">
            <div class="bg-dark-900 border border-dark-700 rounded-2xl shadow-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto" (click)="$event.stopPropagation()">
              <h3 class="text-2xl font-bold text-white mb-6">{{ editingIndex() !== null ? 'Edit Experience' : 'Add New Experience' }}</h3>
              
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Company Name *</label>
                  <input type="text" [(ngModel)]="newExperience.company" class="input" placeholder="e.g., Google">
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Role/Position *</label>
                  <input type="text" [(ngModel)]="newExperience.role" class="input" placeholder="e.g., Senior Software Engineer">
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Start Date *</label>
                    <input type="month" [(ngModel)]="newExperience.startDate" class="input">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">End Date</label>
                    <input type="month" [(ngModel)]="newExperience.endDate" class="input" placeholder="Leave empty if current">
                  </div>
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Achievements (one per line) *</label>
                  <textarea 
                    [(ngModel)]="achievementsText"
                    class="input" 
                    rows="6"
                    placeholder="e.g.,
- Led development of microservices architecture
- Reduced API response time by 60%
- Mentored 5 junior developers"></textarea>
                  <p class="text-xs text-gray-500 mt-1">Start each achievement with a dash (-) or bullet point</p>
                </div>
              </div>
              
              <div class="flex gap-3 justify-end mt-6">
                <button (click)="closeAddModal()" class="btn-ghost">Cancel</button>
                <button (click)="saveNewExperience()" class="btn-primary">
                  <svg class="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  {{ editingIndex() !== null ? 'Save Changes' : 'Add Experience' }}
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
                <h3 class="text-xl font-bold text-white mb-2">Delete Experience?</h3>
                <p class="text-gray-400 mb-6">This action cannot be undone. Are you sure you want to delete this experience?</p>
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
export class ExperienceComponent {
  @Input({ required: true }) experience!: ExperienceItem[];
  
  isEditMode = computed(() => this.authService.isAuthenticated());
  showAddModal = signal(false);
  showDeleteModal = signal(false);
  editingIndex = signal<number | null>(null);
  deletingIndex = signal<number | null>(null);
  achievementsText = '';
  
  newExperience = {
    company: '',
    role: '',
    startDate: '',
    endDate: '',
    achievements: [] as string[],
    order: 0
  };
  
  constructor(
    private authService: AuthService,
    private toastService: ToastService,
    private portfolioService: PortfolioService
  ) {}
  
  sortedExperience = computed(() => {
    return [...this.experience].sort((a, b) => a.order - b.order);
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
    this.newExperience = {
      company: '',
      role: '',
      startDate: '',
      endDate: '',
      achievements: [],
      order: this.experience.length + 1
    };
    this.achievementsText = '';
  }
  
  editExperience(index: number): void {
    const exp = this.sortedExperience()[index];
    this.editingIndex.set(index);
    this.newExperience = {
      company: exp.company,
      role: exp.role,
      startDate: this.formatDateForInput(exp.startDate),
      endDate: exp.endDate ? this.formatDateForInput(exp.endDate) : '',
      achievements: [...exp.achievements],
      order: exp.order
    };
    this.achievementsText = exp.achievements.join('\n');
    this.showAddModal.set(true);
  }
  
  deleteExperience(index: number): void {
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
    const expToDelete = this.sortedExperience()[index];
    const newExp = this.experience.filter(
      e => !(e.company === expToDelete.company && e.role === expToDelete.role)
    );
    this.portfolioService.updateExperience(newExp).subscribe({
      next: () => {
        this.toastService.success('Experience deleted!');
        this.closeDeleteModal();
      },
      error: () => {
        this.toastService.error('Failed to delete experience');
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
  
  saveNewExperience(): void {
    // Validate
    if (!this.newExperience.company || !this.newExperience.role || !this.newExperience.startDate) {
      this.toastService.error('Please fill in all required fields');
      return;
    }
    
    // Parse achievements from text
    const achievements = this.achievementsText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .map(line => line.replace(/^[-•*]\s*/, '')); // Remove leading bullets
    
    if (achievements.length === 0) {
      this.toastService.error('Please add at least one achievement');
      return;
    }
    
    this.newExperience.achievements = achievements;
    const isEditing = this.editingIndex() !== null;
    const newItem: ExperienceItem = {
      ...this.newExperience,
      startDate: new Date(this.newExperience.startDate) as any,
      endDate: this.newExperience.endDate ? new Date(this.newExperience.endDate) as any : null,
    };

    let newArray: ExperienceItem[];
    if (isEditing) {
      const expToUpdate = this.sortedExperience()[this.editingIndex()!];
      newArray = this.experience.map(e =>
        e.company === expToUpdate.company && e.role === expToUpdate.role ? newItem : e
      );
    } else {
      newArray = [...this.experience, newItem];
    }

    this.portfolioService.updateExperience(newArray).subscribe({
      next: () => {
        this.toastService.success(isEditing ? 'Experience updated!' : 'Experience added!');
        this.closeAddModal();
      },
      error: () => this.toastService.error('Failed to save experience'),
    });
  }
}
