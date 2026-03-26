import { Component, EventEmitter, Input, Output } from '@angular/core';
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

  constructor() {}

  sendEmit(message: string) {
    this.send.emit(message);
  }
}
