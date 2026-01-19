import { Directive, ElementRef, Input, HostListener, Output, EventEmitter } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

@Directive({
  selector: '[appEditable]',
  standalone: true
})
export class EditableDirective {
  @Input() appEditable = false;
  @Output() editClick = new EventEmitter<void>();
  
  constructor(
    private el: ElementRef,
    private authService: AuthService
  ) {}
  
  @HostListener('click')
  onClick(): void {
    if (this.appEditable && this.authService.isAuthenticated()) {
      this.editClick.emit();
    }
  }
  
  @HostListener('mouseenter')
  onMouseEnter(): void {
    if (this.appEditable && this.authService.isAuthenticated()) {
      this.el.nativeElement.classList.add('editable-hover');
    }
  }
  
  @HostListener('mouseleave')
  onMouseLeave(): void {
    if (this.appEditable) {
      this.el.nativeElement.classList.remove('editable-hover');
    }
  }
}
