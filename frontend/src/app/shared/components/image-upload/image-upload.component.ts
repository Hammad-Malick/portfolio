import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-upload',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative group">
      <!-- Image Preview or Placeholder - full image, no crop, no circular border -->
      @if (displayImageUrl()) {
        <img 
          [src]="displayImageUrl()" 
          alt="Profile" 
          class="relative w-96 h-96 rounded-xl object-contain">
      } @else {
        <div class="relative z-10 w-96 h-96 rounded-xl overflow-hidden bg-gradient-to-br from-dark-800 to-dark-900 flex items-center justify-center">
          <svg class="w-32 h-32 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
          </svg>
        </div>
      }
      
      <!-- Upload Button (shows on hover) -->
      @if (showUpload()) {
        <div class="absolute inset-0 bg-black/60 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-20"
             (click)="fileInput.click()">
          <div class="text-center text-white">
            <svg class="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            <p class="text-sm font-medium">{{ displayImageUrl() ? 'Change Photo' : 'Upload Photo' }}</p>
          </div>
        </div>
      }
      
      <!-- Hidden File Input -->
      <input 
        #fileInput
        type="file" 
        accept="image/*" 
        class="hidden"
        (change)="onFileSelected($event)">
    </div>
    
    @if (error()) {
      <p class="text-red-500 text-sm mt-2">{{ error() }}</p>
    }
  `
})
export class ImageUploadComponent {
  @Input() set imageUrl(value: string | undefined) {
    this._imageUrlInput.set(value || '');
  }
  @Output() imageSelected = new EventEmitter<string>();

  private _imageUrlInput = signal<string>('');
  private _pendingUpload = signal<string>('');
  showUpload = signal(false);
  error = signal<string>('');

  /** Prefer just-uploaded preview, then saved image from parent */
  displayImageUrl(): string {
    return this._pendingUpload() || this._imageUrlInput();
  }

  setShowUpload(show: boolean) {
    this.showUpload.set(show);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.error.set('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.error.set('Image size should be less than 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      this._pendingUpload.set(base64);
      this.imageSelected.emit(base64);
      this.error.set('');
    };
    reader.readAsDataURL(file);
  }

  clearPending() {
    this._pendingUpload.set('');
  }
}
