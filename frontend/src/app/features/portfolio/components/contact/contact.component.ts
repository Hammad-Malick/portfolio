import { Component, Input, signal, computed, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../../../../core/models/portfolio.model';
import { PortfolioService } from '../../../../core/services/portfolio.service';
import { AuthService } from '../../../../core/services/auth.service';
import { ToastService } from '../../../../core/services/toast.service';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import { EditableDirective } from '../../../../shared/directives/editable.directive';

interface SocialLink {
  type: string;
  url: string;
  label: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollRevealDirective, EditableDirective],
  template: `
    <section id="contact" class="section-padding bg-dark-950">
      <div class="container-width">
        
        <div appScrollReveal>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Let's Work Together
          </h2>
          <div class="w-20 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p class="text-gray-400 text-center max-w-2xl mx-auto mb-16">
            Have a project in mind? Let's connect and discuss how I can help
          </p>
        </div>
        
        <div 
          appScrollReveal
          [revealDelay]="200"
          class="max-w-2xl mx-auto">
          
          <div class="card p-8 space-y-6 relative">
            
            <!-- Email (Primary Contact) -->
            <div 
              [appEditable]="isEditMode()"
              (editClick)="startEditing('email')"
              class="flex items-center gap-4">
              <div class="w-12 h-12 bg-primary-600/20 rounded-full flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
              <div class="flex-1">
                <p class="text-sm text-gray-500 font-medium mb-1">Email</p>
                @if (editingField() === 'email') {
                  <input
                    type="email"
                    [(ngModel)]="editData.email"
                    (blur)="saveField('email')"
                    (keydown.enter)="saveField('email')"
                    (keydown.escape)="cancelEditing()"
                    class="input"
                    autofocus
                  />
                } @else {
                  <a [href]="'mailto:' + contact.email" class="text-lg text-white hover:text-primary-500 transition-colors">
                    {{ contact.email }}
                  </a>
                }
              </div>
            </div>
            
            <div class="border-t border-dark-700 my-4"></div>
            
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-semibold text-white">Social Links</h3>
              @if (isEditMode()) {
                <button 
                  (click)="openAddModal()"
                  class="btn-primary text-sm inline-flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                  </svg>
                  Add Link
                </button>
              }
            </div>
            
            <!-- Social Links -->
            @for (link of socialLinks; track link.type; let idx = $index) {
              <div class="flex items-center gap-4 relative group">
                <div [class]="'w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ' + link.color">
                  @if (link.type === 'phone') {
                    <svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                    </svg>
                  } @else if (link.type === 'linkedin') {
                    <svg class="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  } @else if (link.type === 'github') {
                    <svg class="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  } @else if (link.type === 'twitter') {
                    <svg class="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                    </svg>
                  } @else if (link.type === 'instagram') {
                    <svg class="w-6 h-6 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  } @else if (link.type === 'facebook') {
                    <svg class="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  } @else if (link.type === 'youtube') {
                    <svg class="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  } @else if (link.type === 'website') {
                    <svg class="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path>
                    </svg>
                  } @else {
                    <svg class="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
                    </svg>
                  }
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-500 font-medium mb-1">{{ link.label }}</p>
                  <a [href]="link.url" target="_blank" class="text-lg text-white hover:text-primary-500 transition-colors">
                    {{ getDisplayUrl(link.url) }}
                  </a>
                </div>
                
                <!-- Edit & Delete buttons -->
                @if (isEditMode()) {
                  <div class="flex gap-2">
                    <button 
                      (click)="editLink(idx)"
                      class="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                      title="Edit">
                      <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                      </svg>
                    </button>
                    <button 
                      (click)="deleteLink(idx)"
                      class="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                      title="Delete">
                      <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                      </svg>
                    </button>
                  </div>
                }
              </div>
            }
          </div>
          
          <!-- Add/Edit Modal -->
          @if (showAddModal()) {
            <div class="fixed inset-0 bg-black/80 z-40 flex items-center justify-center p-4" (click)="closeAddModal()">
              <div class="bg-dark-900 border border-dark-700 rounded-2xl shadow-2xl max-w-md w-full p-8" (click)="$event.stopPropagation()">
                <h3 class="text-2xl font-bold text-white mb-6">{{ editingIndex() !== null ? 'Edit Social Link' : 'Add Social Link' }}</h3>
                
                <div class="space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Platform *</label>
                    <select [(ngModel)]="newLink.type" class="input" (change)="onPlatformChange()">
                      <option value="">Select Platform</option>
                      <option value="phone">Phone</option>
                      <option value="linkedin">LinkedIn</option>
                      <option value="github">GitHub</option>
                      <option value="twitter">Twitter/X</option>
                      <option value="instagram">Instagram</option>
                      <option value="facebook">Facebook</option>
                      <option value="youtube">YouTube</option>
                      <option value="website">Personal Website</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  @if (newLink.type === 'other') {
                    <div>
                      <label class="block text-sm font-medium text-gray-300 mb-2">Label *</label>
                      <input type="text" [(ngModel)]="newLink.label" class="input" placeholder="e.g., Portfolio, Blog">
                    </div>
                  }
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">
                      {{ newLink.type === 'phone' ? 'Phone Number' : 'URL' }} *
                    </label>
                    <input 
                      [type]="newLink.type === 'phone' ? 'tel' : 'url'" 
                      [(ngModel)]="newLink.url" 
                      class="input" 
                      [placeholder]="newLink.type === 'phone' ? '+1234567890' : 'https://...'">
                  </div>
                </div>
                
                <div class="flex gap-3 justify-end mt-6">
                  <button (click)="closeAddModal()" class="btn-ghost">Cancel</button>
                  <button (click)="saveLink()" class="btn-primary">
                    <svg class="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    {{ editingIndex() !== null ? 'Save Changes' : 'Add Link' }}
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
                  <h3 class="text-xl font-bold text-white mb-2">Delete Social Link?</h3>
                  <p class="text-gray-400 mb-6">This action cannot be undone. Are you sure you want to delete this link?</p>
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
      </div>
    </section>
    
    <!-- Footer -->
    <footer class="bg-dark-900 border-t border-dark-800 text-white py-12">
      <div class="container-width">
        <div class="text-center">
          <p class="text-gray-500 mb-4">
            © {{ currentYear }} Hammad Malick. All rights reserved.
          </p>
          <p class="text-gray-600 text-sm">
            Built with Angular, NestJS, and MongoDB
          </p>
        </div>
      </div>
    </footer>
  `
})
export class ContactComponent implements OnChanges {
  @Input({ required: true }) contact!: Contact;
  
  isEditMode = computed(() => this.authService.isAuthenticated());
  editingField = signal<string | null>(null);
  showAddModal = signal(false);
  showDeleteModal = signal(false);
  editingIndex = signal<number | null>(null);
  deletingIndex = signal<number | null>(null);
  editData: any = {};
  currentYear = new Date().getFullYear();
  
  socialLinks: SocialLink[] = [];
  
  newLink: Partial<SocialLink> = {
    type: '',
    url: '',
    label: '',
    icon: '',
    color: ''
  };
  
  platformConfig: { [key: string]: { label: string, icon: string, color: string } } = {
    phone: {
      label: 'Phone',
      icon: '<svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>',
      color: 'bg-green-600/20'
    },
    linkedin: {
      label: 'LinkedIn',
      icon: '<svg class="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
      color: 'bg-blue-600/20'
    },
    github: {
      label: 'GitHub',
      icon: '<svg class="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>',
      color: 'bg-gray-700/20'
    },
    twitter: {
      label: 'Twitter / X',
      icon: '<svg class="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>',
      color: 'bg-blue-400/20'
    },
    instagram: {
      label: 'Instagram',
      icon: '<svg class="w-6 h-6 text-pink-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>',
      color: 'bg-pink-500/20'
    },
    facebook: {
      label: 'Facebook',
      icon: '<svg class="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
      color: 'bg-blue-600/20'
    },
    youtube: {
      label: 'YouTube',
      icon: '<svg class="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
      color: 'bg-red-500/20'
    },
    website: {
      label: 'Website',
      icon: '<svg class="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>',
      color: 'bg-purple-500/20'
    },
    other: {
      label: 'Other',
      icon: '<svg class="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>',
      color: 'bg-gray-500/20'
    }
  };
  
  constructor(
    private portfolioService: PortfolioService,
    private authService: AuthService,
    private toastService: ToastService
  ) {}
  
  ngOnChanges(ch: SimpleChanges) {
    if (ch['contact'] && this.contact) this.initializeSocialLinks();
  }

  initializeSocialLinks(): void {
    if (this.contact.socialLinks && this.contact.socialLinks.length > 0) {
      this.socialLinks = this.contact.socialLinks.map(sl => ({
        ...sl,
        icon: this.platformConfig[sl.type]?.icon ?? '',
        color: this.platformConfig[sl.type]?.color ?? 'bg-gray-500/20',
      }));
      return;
    }
    this.socialLinks = [];
    if (this.contact.phone) {
      this.socialLinks.push({
        type: 'phone',
        url: this.contact.phone,
        label: 'Phone',
        icon: this.platformConfig['phone'].icon,
        color: this.platformConfig['phone'].color,
      });
    }
    if (this.contact.linkedin) {
      this.socialLinks.push({
        type: 'linkedin',
        url: this.contact.linkedin,
        label: 'LinkedIn',
        icon: this.platformConfig['linkedin'].icon,
        color: this.platformConfig['linkedin'].color,
      });
    }
    if (this.contact.github) {
      this.socialLinks.push({
        type: 'github',
        url: this.contact.github,
        label: 'GitHub',
        icon: this.platformConfig['github'].icon,
        color: this.platformConfig['github'].color,
      });
    }
  }
  
  getDisplayUrl(url: string): string {
    if (url.startsWith('tel:')) {
      return url.replace('tel:', '');
    }
    if (url.startsWith('http')) {
      try {
        const urlObj = new URL(url);
        return urlObj.hostname.replace('www.', '');
      } catch {
        return url;
      }
    }
    return url;
  }
  
  startEditing(field: string): void {
    this.editingField.set(field);
    this.editData = { ...this.contact };
  }
  
  saveField(field: string): void {
    const updates: any = {};
    updates[field] = this.editData[field];
    
    this.portfolioService.updateContact(updates).subscribe({
      next: () => {
        this.toastService.success('Contact information updated');
        this.editingField.set(null);
      },
      error: () => {
        this.toastService.error('Failed to update contact information');
      }
    });
  }
  
  cancelEditing(): void {
    this.editingField.set(null);
    this.editData = {};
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
    this.newLink = {
      type: '',
      url: '',
      label: '',
      icon: '',
      color: ''
    };
  }
  
  onPlatformChange(): void {
    const type = this.newLink.type;
    if (type && type !== 'other' && this.platformConfig[type]) {
      this.newLink.label = this.platformConfig[type].label;
      this.newLink.icon = this.platformConfig[type].icon;
      this.newLink.color = this.platformConfig[type].color;
    }
  }
  
  editLink(index: number): void {
    const link = this.socialLinks[index];
    this.editingIndex.set(index);
    this.newLink = { ...link };
    this.showAddModal.set(true);
  }
  
  deleteLink(index: number): void {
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
    const newLinks = this.socialLinks.filter((_, i) => i !== index);
    const toPersist = newLinks.map(({ type, url, label }) => ({ type, url, label }));
    this.portfolioService.updateContact({ socialLinks: toPersist }).subscribe({
      next: () => {
        this.toastService.success('Social link deleted!');
        this.closeDeleteModal();
      },
      error: () => {
        this.toastService.error('Failed to delete social link');
        this.closeDeleteModal();
      },
    });
  }
  
  saveLink(): void {
    // Validate
    if (!this.newLink.type || !this.newLink.url) {
      this.toastService.error('Please fill in all required fields');
      return;
    }
    
    if (this.newLink.type === 'other' && !this.newLink.label) {
      this.toastService.error('Please provide a label for custom link');
      return;
    }
    
    // Set icon and color if not already set
    if (!this.newLink.icon && this.newLink.type && this.platformConfig[this.newLink.type!]) {
      this.newLink.icon = this.platformConfig[this.newLink.type!].icon;
      this.newLink.color = this.platformConfig[this.newLink.type!].color;
      this.newLink.label = this.platformConfig[this.newLink.type!].label;
    }
    
    if (this.newLink.type === 'phone' && !this.newLink.url.startsWith('tel:')) {
      this.newLink.url = 'tel:' + this.newLink.url;
    }
    const isEditing = this.editingIndex() !== null;
    const persistItem = { type: this.newLink.type!, url: this.newLink.url!, label: this.newLink.label! };
    const cfg = this.platformConfig[this.newLink.type!] || this.platformConfig['other'];
    const newItem: SocialLink = { ...persistItem, icon: cfg?.icon ?? '', color: cfg?.color ?? 'bg-gray-500/20' };

    let newLinks: SocialLink[];
    if (isEditing) {
      newLinks = this.socialLinks.map((l, i) => (i === this.editingIndex()! ? newItem : l));
    } else {
      newLinks = [...this.socialLinks, newItem];
    }
    const toPersist = newLinks.map(({ type, url, label }) => ({ type, url, label }));

    this.portfolioService.updateContact({ socialLinks: toPersist }).subscribe({
      next: () => {
        this.toastService.success(isEditing ? 'Social link updated!' : 'Social link added!');
        this.closeAddModal();
      },
      error: () => this.toastService.error('Failed to save social link'),
    });
  }
}
