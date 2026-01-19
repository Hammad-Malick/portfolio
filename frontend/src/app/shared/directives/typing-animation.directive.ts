import { Directive, ElementRef, Input, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appTyping]',
  standalone: true
})
export class TypingAnimationDirective implements OnInit, OnDestroy {
  @Input() appTyping: string = '';
  @Input() typingSpeed: number = 100; // milliseconds per character
  @Input() startDelay: number = 500; // delay before starting
  @Input() showCursor: boolean = true;
  
  private timeoutId: any;
  private currentIndex = 0;
  
  constructor(private el: ElementRef) {}
  
  ngOnInit(): void {
    // Clear initial content
    this.el.nativeElement.textContent = '';
    
    // Add cursor if enabled
    if (this.showCursor) {
      this.el.nativeElement.classList.add('typing-cursor');
    }
    
    // Start typing after delay
    this.timeoutId = setTimeout(() => {
      this.typeNextCharacter();
    }, this.startDelay);
  }
  
  private typeNextCharacter(): void {
    if (this.currentIndex < this.appTyping.length) {
      const currentText = this.appTyping.substring(0, this.currentIndex + 1);
      this.el.nativeElement.textContent = currentText;
      this.currentIndex++;
      
      this.timeoutId = setTimeout(() => {
        this.typeNextCharacter();
      }, this.typingSpeed);
    } else {
      // Remove cursor after typing is complete
      if (this.showCursor) {
        setTimeout(() => {
          this.el.nativeElement.classList.remove('typing-cursor');
        }, 1000);
      }
    }
  }
  
  ngOnDestroy(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }
}
