import { Directive, ElementRef, OnInit, Input, AfterViewInit } from '@angular/core';
import { AnimationService } from '../../core/services/animation.service';

@Directive({
  selector: '[appStaggerChildren]',
  standalone: true
})
export class StaggerChildrenDirective implements AfterViewInit {
  @Input() staggerDelay = 100;
  @Input() childSelector = '.stagger-item';
  
  constructor(
    private el: ElementRef,
    private animationService: AnimationService
  ) {}
  
  ngAfterViewInit(): void {
    const children = this.el.nativeElement.querySelectorAll(this.childSelector) as HTMLElement[];
    
    if (children.length > 0) {
      this.animationService.staggerReveal(Array.from(children), this.staggerDelay);
    }
  }
}
