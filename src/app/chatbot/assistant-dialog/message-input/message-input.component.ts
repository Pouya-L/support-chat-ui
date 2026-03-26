import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'app-assistant-message-input',
  templateUrl: './message-input.component.html',
  styleUrls: ['./message-input.component.scss'],
  standalone: false,
})
export class MessageInput {
  @Input() value: any = '';
  @Input() placeholder: string = '';

  @Input() showError: boolean = false;
  @Input() disabled = false;

  @Output()
  send = new EventEmitter();

  @Output()
  onChange = new EventEmitter();

  @ViewChild('textInput') textInput!: ElementRef<HTMLInputElement>;

  constructor() {}

  changed(event: any) {
    this.value = event;
    this.onChange.emit(this.value);
  }

  handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendEmit();
    }
  }

  sendEmit() {
    if (this.disabled || !this.value) {
      return;
    }

    this.send.emit(this.value);
  }

  focus(): void {
    if (this.textInput) {
      this.textInput.nativeElement.focus();
      const length = this.textInput.nativeElement.value.length;
      this.textInput.nativeElement.setSelectionRange(length, length);
    }
  }
}
