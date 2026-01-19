import { Injectable } from '@angular/core';

export interface AnimationOptions {
  duration?: number;
  delay?: number;
  easing?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AnimationService {
  private readonly DEFAULT_DURATION = 300;
  private readonly DEFAULT_EASING = 'cubic-bezier(0.4, 0.0, 0.2, 1)';
  
  constructor() {}
  
  /**
   * Check if user prefers reduced motion
   */
  respectsReducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  
  /**
   * Get adjusted duration based on user preferences
   */
  private getAdjustedDuration(duration: number): number {
    return this.respectsReducedMotion() ? 0 : duration;
  }
  
  /**
   * Fade in animation
   */
  fadeIn(element: HTMLElement, options: AnimationOptions = {}): void {
    const duration = this.getAdjustedDuration(options.duration || this.DEFAULT_DURATION);
    const delay = options.delay || 0;
    const easing = options.easing || this.DEFAULT_EASING;
    
    element.style.opacity = '0';
    element.style.transition = `opacity ${duration}ms ${easing} ${delay}ms`;
    
    requestAnimationFrame(() => {
      element.style.opacity = '1';
    });
  }
  
  /**
   * Slide up animation
   */
  slideUp(element: HTMLElement, options: AnimationOptions = {}): void {
    const duration = this.getAdjustedDuration(options.duration || this.DEFAULT_DURATION);
    const delay = options.delay || 0;
    const easing = options.easing || this.DEFAULT_EASING;
    
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`;
    
    requestAnimationFrame(() => {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    });
  }
  
  /**
   * Scale in animation
   */
  scaleIn(element: HTMLElement, options: AnimationOptions = {}): void {
    const duration = this.getAdjustedDuration(options.duration || this.DEFAULT_DURATION);
    const delay = options.delay || 0;
    const easing = options.easing || this.DEFAULT_EASING;
    
    element.style.opacity = '0';
    element.style.transform = 'scale(0.96)';
    element.style.transition = `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`;
    
    requestAnimationFrame(() => {
      element.style.opacity = '1';
      element.style.transform = 'scale(1)';
    });
  }
  
  /**
   * Stagger reveal for lists
   */
  staggerReveal(elements: HTMLElement[], staggerDelay = 100): void {
    elements.forEach((element, index) => {
      this.slideUp(element, {
        delay: index * staggerDelay,
        duration: 500
      });
    });
  }
  
  /**
   * Morph height animation
   */
  morphHeight(element: HTMLElement, callback: () => void): void {
    const duration = this.getAdjustedDuration(this.DEFAULT_DURATION);
    
    // Record initial height
    const startHeight = element.offsetHeight;
    
    // Execute callback (which changes content)
    callback();
    
    // Get final height
    const endHeight = element.scrollHeight;
    
    // Set initial height
    element.style.height = `${startHeight}px`;
    element.style.overflow = 'hidden';
    element.style.transition = `height ${duration}ms ${this.DEFAULT_EASING}`;
    
    requestAnimationFrame(() => {
      element.style.height = `${endHeight}px`;
      
      setTimeout(() => {
        element.style.height = '';
        element.style.overflow = '';
        element.style.transition = '';
      }, duration);
    });
  }
  
  /**
   * Pulse animation (for loading/saving indicators)
   */
  pulse(element: HTMLElement, duration = 1000): void {
    if (this.respectsReducedMotion()) return;
    
    element.style.animation = `pulse ${duration}ms ease-in-out infinite`;
  }
  
  /**
   * Remove all animations from element
   */
  clearAnimations(element: HTMLElement): void {
    element.style.animation = '';
    element.style.transition = '';
    element.style.transform = '';
    element.style.opacity = '';
  }
}
