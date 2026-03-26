import { Component, EventEmitter, Input, Output, ViewChild, ElementRef } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-assistant-message-suggestions',
  templateUrl: './message-suggestions.component.html',
  styleUrls: ['./message-suggestions.component.scss'],
  standalone: false,
})
export class MessageSuggestions {
  @Input()
  suggestions!: BehaviorSubject<string[]>;

  @Output()
  send = new EventEmitter<string>();

  @ViewChild('suggestionsContainer') suggestionsContainer!: ElementRef;

  canScrollLeft = false;
  canScrollRight = true;

  constructor() {}

  sendEmit(message: string) {
    this.send.emit(message);
  }

  scrollLeft() {
    if (this.suggestionsContainer) {
      this.suggestionsContainer.nativeElement.scrollBy({ left: -150, behavior: 'smooth' });
      setTimeout(() => this.updateScrollButtons(), 300);
    }
  }

  scrollRight() {
    if (this.suggestionsContainer) {
      this.suggestionsContainer.nativeElement.scrollBy({ left: 150, behavior: 'smooth' });
      setTimeout(() => this.updateScrollButtons(), 300);
    }
  }

  updateScrollButtons() {
    if (this.suggestionsContainer) {
      const el = this.suggestionsContainer.nativeElement;
      this.canScrollLeft = el.scrollLeft > 0;
      this.canScrollRight = el.scrollLeft < el.scrollWidth - el.clientWidth - 5;
    }
  }
}
