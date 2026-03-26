import { AfterViewInit, Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AssistantService } from './assistant-service';
import { MessageInput } from './message-input/message-input.component';
import { AnimationOptions } from 'ngx-lottie';

@Component({
  selector: 'app-assistant-dialog',
  templateUrl: './assistant-dialog.component.html',
  styleUrls: ['./assistant-dialog.component.scss'],
  standalone: false,
})
export class AssistantDialogComponent implements AfterViewInit {
  @ViewChild('messagesContainer') messagesContainer!: ElementRef;
  @ViewChild('messageInput') messageInput!: MessageInput;

  assistant_animation: AnimationOptions = { path: '/assets/lottie/assistant-animation.json' };

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { isSmall: boolean },
    public assistantService: AssistantService,
    private dialogRef: MatDialogRef<AssistantDialogComponent>,
  ) {}

  ngAfterViewInit(): void {
    this.assistantService.resetService();

    this.assistantService.scrollToBottomTrigger.subscribe(() => {
      this.scrollToBottom();
    });

    this.assistantService.focusInputTrigger.subscribe(() => {
      if (!this.data.isSmall) {
        this.focusInput();
      }
    });
  }

  sendMessage(receivedMessage?: string): void {
    this.assistantService.sendMessage(receivedMessage);
  }

  focusInput(): void {
    setTimeout(() => {
      if (this.messageInput) {
        this.messageInput.focus();
      }
    });
  }

  scrollToBottom(): void {
    setTimeout(() => {
      if (this.messagesContainer) {
        this.messagesContainer.nativeElement.scrollTop =
          this.messagesContainer.nativeElement.scrollHeight;
      }
    });
  }

  startNewConversation() {
    this.assistantService.startNewConversation();
  }

  openConversationHistory() {
    this.assistantService.getConversationHistory();
  }

  openConversation(threadId: string) {
    this.assistantService.openConversation(threadId);
  }

  openIntercom() {
    this.assistantService.sendMessageToIntercom('Hello!').subscribe(() => {
      this.dialogRef.close();
      (<any>window).Intercom('show');
    });
  }

  closeDialog() {
    this.dialogRef.close();
  }

  submitResolutionFeedback(feedback: 'up' | 'down'): void {
    this.assistantService.submitFeedback(feedback);
  }
}
