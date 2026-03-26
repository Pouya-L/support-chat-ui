import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService, RequestParameters } from './api-service';
import moment from 'moment';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AssistantService {
  dialogAddAppRef;

  threadId: BehaviorSubject<string> = new BehaviorSubject<string>(null);

  messagesList: BehaviorSubject<any[]> = new BehaviorSubject<any[]>([]);
  messageInput: BehaviorSubject<string> = new BehaviorSubject<string>(null);
  suggestions: BehaviorSubject<string[]> = new BehaviorSubject<string[]>([]);

  loading: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  loadingMessage: BehaviorSubject<string> = new BehaviorSubject<string>(null);

  timeouts: ReturnType<typeof setTimeout>[] = [];

  threadsList: BehaviorSubject<any[]> = new BehaviorSubject<any[]>(null);
  loadingConversationHistory: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  loadingConversation: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  scrollToBottomTrigger: BehaviorSubject<void> = new BehaviorSubject<void>(null);
  focusInputTrigger: BehaviorSubject<void> = new BehaviorSubject<void>(null);

  isLoggedIn: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(true);

  previousResponse: BehaviorSubject<any> = new BehaviorSubject<any>(null);

  issueResolved: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  constructor(
    private requestsService: ApiService,
    private router: Router,
  ) {
    this.loading.subscribe((isLoading) => {
      this.clearTimeouts();

      if (isLoading) {
        const loadingMessages: { delay: number; message: string }[] = [
          { delay: 3000, message: 'Preparing your answer...' },
          { delay: 8000, message: 'Still working on it...' },
          { delay: 15000, message: 'Almost there...' },
          { delay: 30000, message: 'Taking longer than expected...' },
        ];

        for (const loadingMessage of loadingMessages) {
          const timeout = setTimeout(() => {
            this.loadingMessage.next(loadingMessage.message);
          }, loadingMessage.delay);

          this.timeouts.push(timeout);
        }
      } else {
        this.loadingMessage.next(null);
      }
    });
  }

  private clearTimeouts() {
    for (const timeout of this.timeouts) {
      if (timeout) {
        clearTimeout(timeout);
      }
    }
    this.timeouts.length = 0;
  }

  resetService() {
    this.threadId.next(null);

    this.messagesList.next([]);
    this.messageInput.next(null);
    this.loading.next(false);
    this.loadingMessage.next(null);
    this.resetSuggestions();

    this.threadsList.next(null);
    this.loadingConversationHistory.next(false);
    this.loadingConversation.next(false);

    this.scrollToBottomTrigger.next();

    this.previousResponse.next(null);
    this.issueResolved.next(false);
  }

  resetSuggestions() {
    this.suggestions.next([
      'I can’t finalize checkout!',
      'I didn’t receive my item!',
      'I was charged twice!',
      'I was charged the wrong amount',
      'I lost my wallet',
    ]);
  }

  startNewConversation(): void {
    this.threadId.next(null);
    this.messagesList.next([]);
    this.loading.next(false);
    this.resetSuggestions();

    this.threadsList.next(null);
    this.loadingConversationHistory.next(false);
    this.loadingConversation.next(false);

    this.issueResolved.next(false);

    this.scrollToBottomTrigger.next();
    this.focusInputTrigger.next();
  }

  getConversationHistory(): void {
    return;

    this.threadsList.next(null);
    this.loadingConversationHistory.next(true);
    this.scrollToBottomTrigger.next();

    const parameters: RequestParameters[] = [];
    parameters.push({ label: 'order', data: 'DESC' });
    parameters.push({ label: 'sort', data: 'updated_at' });
    parameters.push({ label: 'limit', data: '5' });

    if (this.threadId.value) {
      parameters.push({ label: 'exclude_thread_id', data: this.threadId.value });
    }

    this.requestsService.get(`/api/assistant/threads`, parameters, true).subscribe({
      next: (res: any) => {
        this.loadingConversationHistory.next(false);
        this.threadsList.next(
          res.map((thread) => ({
            ...thread,
            updated_at: moment(thread.updated_at).local().calendar(null, {
              sameDay: `[Today] h:mm A`,
              lastDay: `[Yesterday] h:mm A`,
              lastWeek: 'MM/DD, h:mm A',
              sameElse: 'MM/DD/YYYY h:mm A',
            }),
          })),
        );
        this.scrollToBottomTrigger.next();
      },
      error: () => {
        this.loadingConversationHistory.next(false);
        const errorMessage =
          'Opps! Something went wrong while fetching previous conversations. 😔\n\nPlease try again later.';
        this.messagesList.next(
          this.messagesList.value.concat({
            type: 'error',
            content: errorMessage,
            timestamp: moment().local().format(`[Today] h:mm A`),
          }),
        );
        this.scrollToBottomTrigger.next();
      },
    });
  }

  openConversation(threadId: string): void {
    const thread = this.threadsList.value.find((item) => item.thread_id === threadId);

    this.threadsList.next(null);
    this.threadId.next(threadId);
    this.messagesList.next([]);
    this.loadingConversation.next(true);
    this.suggestions.next([]);

    this.requestsService.get(`/api/assistant/threads/${threadId}`, [], true).subscribe({
      next: (res: any) => {
        this.loadingConversation.next(false);

        this.messagesList.next(
          res.map((message) => ({
            type: message.author === 'system' ? 'ai' : 'user',
            content: message.content,
            timestamp: moment(message.timestamp).local().calendar(null, {
              sameDay: `[Today] h:mm A`,
              lastDay: `[Yesterday] h:mm A`,
              lastWeek: 'MM/DD, h:mm A',
              sameElse: 'MM/DD/YYYY h:mm A',
            }),
          })),
        );

        this.suggestions.next(thread.suggestions);

        this.scrollToBottomTrigger.next();
        this.focusInputTrigger.next();
      },
      error: () => {
        this.loadingConversation.next(false);
        const errorMessage =
          'Oops! Something went wrong while loading the conversation. 😔\n\nPlease try again later.';
        this.messagesList.next(
          this.messagesList.value.concat({
            type: 'error',
            content: errorMessage,
            timestamp: moment().local().format(`[Today] h:mm A`),
          }),
        );
        this.scrollToBottomTrigger.next();
        this.focusInputTrigger.next();
      },
    });
  }

  sendMessage(receivedMessage: string): void {
    const message = receivedMessage || this.messageInput.value;

    this.messagesList.next(
      this.messagesList.value.concat({
        type: 'user',
        content: message,
        timestamp: moment().format(`[Today] h:mm A`),
      }),
    );

    this.messageInput.next(null);
    this.threadsList.next(null);
    this.loading.next(true);
    this.suggestions.next([]);

    this.scrollToBottomTrigger.next();

    const walletAddress: string = '0xC08a2cF6154256D17c53bE3E94E8a8ce0Fdf184f';
    let conversation: any[] = [];
    if (this.previousResponse.value && this.previousResponse.value.conversation) {
      conversation = this.previousResponse.value.conversation as any[];
      conversation[conversation.length - 1].user = receivedMessage;
    } else {
      conversation.push({
        gpt: '',
        user: receivedMessage,
      });
    }

    this.requestsService
      .postWithJson(`/`, {
        wallet_address: walletAddress,
        conversation: conversation,
      })
      .subscribe({
        next: (res: any) => {
          this.loading.next(false);
          this.previousResponse.next(res);
          this.threadId.next(res.thread_id);

          const aiMessage: any = {
            type: 'ai',
            content: res.conversation[res.conversation.length - 1].gpt,
            timestamp: moment().local().format(`[Today] h:mm A`),
          };

          if (res.evaluation) {
            aiMessage.isResolutionQuestion = true;
            this.issueResolved.next(true);
          }

          this.messagesList.next(this.messagesList.value.concat(aiMessage));

          if (res.suggestions) {
            this.suggestions.next(res.suggestions);
          }

          this.scrollToBottomTrigger.next();
          this.focusInputTrigger.next();
        },
        error: () => {
          this.loading.next(false);
          const errorMessage =
            'Oops! Something went wrong on my end. 😔\n\nFeel free to rephrase your question or try again!';
          this.messagesList.next(
            this.messagesList.value.concat({
              type: 'error',
              content: errorMessage,
              timestamp: moment().local().format(`[Today] h:mm A`),
            }),
          );

          this.scrollToBottomTrigger.next();
          this.focusInputTrigger.next();
        },
      });
  }

  updateMessageInput(value: string) {
    this.messageInput.next(value);
  }

  submitFeedback(feedback: 'up' | 'down'): void {
    const threadId = this.threadId.value;
    if (!threadId) {
      return;
    }

    this.requestsService
      .postWithJson(`/api/assistant/feedback`, {
        thread_id: threadId,
        feedback: feedback,
      })
      .subscribe({
        next: () => {},
        error: () => {
          const errorMessage = 'Failed to submit feedback. Please try again.';
          this.messagesList.next(
            this.messagesList.value.concat({
              type: 'error',
              content: errorMessage,
              timestamp: moment().local().format(`[Today] h:mm A`),
            }),
          );
        },
      });
  }
}
