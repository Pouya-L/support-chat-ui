import { Component, DOCUMENT, Inject, signal } from '@angular/core';
import { HelpButtonModule } from './chatbot/help-button/help-button.module';

@Component({
  selector: 'app-root',
  imports: [HelpButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private intercomBooted: boolean = false;
  protected readonly title = signal('support-chat-ui');

  constructor(@Inject(DOCUMENT) private document: any) {
    if (this.intercomBooted) {
      return;
    }

    this.intercomBooted = true;

    const script = this.document.createElement('script');
    script.async = true;
    script.src = `http://dev.connect.aptoide.com/assets/intercom.js`;
    this.document.body.prepend(script);
  }
}
