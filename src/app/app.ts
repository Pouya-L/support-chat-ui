import { Component, signal } from '@angular/core';
import { HelpButtonModule } from './chatbot/help-button/help-button.module';

@Component({
  selector: 'app-root',
  imports: [HelpButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('support-chat-ui');
}
