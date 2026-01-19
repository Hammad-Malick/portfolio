import { Directive, ElementRef, OnInit, OnDestroy, Input } from '@angular/core';
import { AnimationService } from '../../core/services/animation.service';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  @Input() revealDelay = 0;
  @Input() revealDuration = 500;
  
  private observer: IntersectionObserver | null = null;
  private hasRevealed = false;
  
  constructor(
    private el: ElementRef,
    private animationService: AnimationService
  ) {}
  
  ngOnInit(): void {
    // Initially hide element
    this.el.nativeElement.style.opacity = '0';
    this.el.nativeElement.style.transform = 'translateY(20px)';
    
    // Set up Intersection Observer
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !this.hasRevealed) {
            this.reveal();
            this.hasRevealed = true;
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );
    
    this.observer.observe(this.el.nativeElement);
  }
  
  private reveal(): void {
    this.animationService.slideUp(this.el.nativeElement, {
      duration: this.revealDuration,
      delay: this.revealDelay
    });
  }
  
  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
