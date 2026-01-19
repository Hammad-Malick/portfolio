import { Directive, ElementRef, Input, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appMultiTyping]',
  standalone: true
})
export class MultiTypingDirective implements OnInit, OnDestroy {
  @Input() appMultiTyping: string[] = [];
  @Input() typingSpeed: number = 80; // milliseconds per character
  @Input() deletingSpeed: number = 50; // milliseconds per character when deleting
  @Input() pauseDuration: number = 2000; // pause after completing a word
  @Input() startDelay: number = 500;
  
  private timeoutId: any;
  private currentTextIndex = 0;
  private currentCharIndex = 0;
  private isDeleting = false;
  
  constructor(private el: ElementRef) {}
  
  ngOnInit(): void {
    if (this.appMultiTyping.length === 0) return;
    
    this.el.nativeElement.textContent = '';
    this.el.nativeElement.classList.add('typing-cursor');
    
    this.timeoutId = setTimeout(() => {
      this.animate();
    }, this.startDelay);
  }
  
  private animate(): void {
    const currentText = this.appMultiTyping[this.currentTextIndex];
    
    if (!this.isDeleting && this.currentCharIndex <= currentText.length) {
      // Typing forward
      this.el.nativeElement.textContent = currentText.substring(0, this.currentCharIndex);
      this.currentCharIndex++;
      
      if (this.currentCharIndex > currentText.length) {
        // Finished typing, pause then start deleting
        this.timeoutId = setTimeout(() => {
          this.isDeleting = true;
          this.animate();
        }, this.pauseDuration);
        return;
      }
      
      this.timeoutId = setTimeout(() => this.animate(), this.typingSpeed);
    } else if (this.isDeleting && this.currentCharIndex >= 0) {
      // Deleting
      this.el.nativeElement.textContent = currentText.substring(0, this.currentCharIndex);
      this.currentCharIndex--;
      
      if (this.currentCharIndex < 0) {
        // Finished deleting, move to next text
        this.isDeleting = false;
        this.currentTextIndex = (this.currentTextIndex + 1) % this.appMultiTyping.length;
        this.currentCharIndex = 0;
        
        this.timeoutId = setTimeout(() => this.animate(), 500);
        return;
      }
      
      this.timeoutId = setTimeout(() => this.animate(), this.deletingSpeed);
    }
  }
  
  ngOnDestroy(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }
}
