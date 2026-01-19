import { Directive, ElementRef, HostListener, Input } from '@angular/core';
import { AnimationService } from '../../core/services/animation.service';

@Directive({
  selector: '[appHoverLift]',
  standalone: true
})
export class HoverLiftDirective {
  @Input() liftAmount = '4px';
  @Input() liftScale = '1.02';
  
  constructor(
    private el: ElementRef,
    private animationService: AnimationService
  ) {
    // Set transition
    this.el.nativeElement.style.transition = 'transform 200ms cubic-bezier(0.4, 0.0, 0.2, 1), box-shadow 200ms cubic-bezier(0.4, 0.0, 0.2, 1)';
  }
  
  @HostListener('mouseenter')
  onMouseEnter(): void {
    if (this.animationService.respectsReducedMotion()) return;
    
    this.el.nativeElement.style.transform = `translateY(-${this.liftAmount}) scale(${this.liftScale})`;
  }
  
  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.el.nativeElement.style.transform = 'translateY(0) scale(1)';
  }
}
