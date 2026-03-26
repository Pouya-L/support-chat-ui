import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AssistantService {
  dialogAddAppRef: any;

  messagesList = new BehaviorSubject<any[]>([]);
  messageInput = new BehaviorSubject<string>('');
  suggestions = new BehaviorSubject<string[]>([
    'Where is my purchase?',
    'Refund status',
    'Talk to an agent',
  ]);

  loading = new BehaviorSubject<boolean>(false);
  loadingMessage = new BehaviorSubject<string | null>(null);

  threadsList = new BehaviorSubject<any[] | null>(null);
  loadingConversationHistory = new BehaviorSubject<boolean>(false);
  loadingConversation = new BehaviorSubject<boolean>(false);

  scrollToBottomTrigger = new BehaviorSubject<void>(undefined);
  focusInputTrigger = new BehaviorSubject<void>(undefined);

  isLoggedIn = new BehaviorSubject<boolean>(true);

  resetService() {
    this.messagesList.next([]);
    this.messageInput.next('');
    this.loading.next(false);
    this.loadingMessage.next(null);
    this.suggestions.next(['Where is my purchase?', 'Refund status', 'Talk to an agent']);
    this.threadsList.next(null);
    this.scrollToBottomTrigger.next();
  }

  startNewConversation() {
    this.resetService();
    this.focusInputTrigger.next();
  }

  getConversationHistory() {
    this.loadingConversationHistory.next(true);

    setTimeout(() => {
      this.loadingConversationHistory.next(false);
      this.threadsList.next([
        {
          thread_id: '1',
          updated_at: 'Today 10:15 AM',
          last_message: { content: 'Payment failed during checkout' },
          suggestions: ['Retry payment', 'Talk to an agent'],
        },
        {
          thread_id: '2',
          updated_at: 'Yesterday 3:42 PM',
          last_message: { content: 'Refund status for order #12345' },
          suggestions: ['Refund status', 'Show transaction details'],
        },
      ]);
      this.scrollToBottomTrigger.next();
    }, 700);
  }

  openConversation(threadId: string) {
    this.loadingConversation.next(true);

    setTimeout(() => {
      this.loadingConversation.next(false);
      this.threadsList.next(null);
      this.messagesList.next([
        {
          type: 'user',
          content: 'I need help with my payment.',
          timestamp: 'Today 10:10 AM',
        },
        {
          type: 'ai',
          content: 'Sure — I can help you check your payment status.',
          timestamp: 'Today 10:11 AM',
        },
      ]);
      this.suggestions.next(['Payment failed', 'Refund status']);
      this.scrollToBottomTrigger.next();
      this.focusInputTrigger.next();
    }, 700);
  }

  sendMessage(receivedMessage?: string) {
    const message = receivedMessage || this.messageInput.value;
    if (!message?.trim()) return;

    this.messagesList.next([
      ...this.messagesList.value,
      {
        type: 'user',
        content: message,
        timestamp: 'Now',
      },
    ]);

    this.messageInput.next('');
    this.loading.next(true);
    this.suggestions.next([]);
    this.scrollToBottomTrigger.next();

    setTimeout(() => {
      this.loading.next(false);
      this.messagesList.next([
        ...this.messagesList.value,
        {
          type: 'ai',
          content: `Mock reply: I understood "${message}".`,
          timestamp: 'Now',
        },
      ]);
      this.suggestions.next(['Where is my purchase?', 'Refund status', 'Talk to an agent']);
      this.scrollToBottomTrigger.next();
      this.focusInputTrigger.next();
    }, 1000);
  }

  updateMessageInput(value: string) {
    this.messageInput.next(value);
  }
}
