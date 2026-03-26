import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HelpButtonModule } from './chatbot/help-button/help-button.module';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HelpButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('support-chat-ui');
}
