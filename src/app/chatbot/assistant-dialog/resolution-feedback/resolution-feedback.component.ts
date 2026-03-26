import { Component, EventEmitter, Output, ChangeDetectionStrategy } from '@angular/core';
import { signal } from '@angular/core';

@Component({
  selector: 'app-resolution-feedback',
  templateUrl: './resolution-feedback.component.html',
  styleUrls: ['./resolution-feedback.component.scss'],
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResolutionFeedbackComponent {
  @Output()
  feedbackSubmitted = new EventEmitter<'up' | 'down'>();

  selectedFeedback = signal<'up' | 'down' | null>(null);
  isSubmitted = signal(false);

  submitFeedback(feedback: 'up' | 'down'): void {
    this.selectedFeedback.set(feedback);
    this.isSubmitted.set(true);
    this.feedbackSubmitted.emit(feedback);
  }
}
