import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-assistant-options-dropdown',
  templateUrl: './options-dropdown.component.html',
  styleUrls: ['./options-dropdown.component.scss'],
  standalone: false,
})
export class OptionsDropdown {
  @Input() loading: boolean = false;
  @Input() isLoggedIn: boolean = false;

  @Output() startNewConversation = new EventEmitter();
  @Output() openConversationHistory = new EventEmitter();
  @Output() openIntercom = new EventEmitter();

  showDropdown: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  isHovering: boolean = false;

  constructor() {}

  toggleDropdown() {
    if (!!this.loading) {
      return;
    }
    this.showDropdown.next(!this.showDropdown.value);
  }

  closeDropdown() {
    if (this.showDropdown.value) {
      this.showDropdown.next(false);
    }
  }
}
