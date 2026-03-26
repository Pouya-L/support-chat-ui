import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AssistantDialogComponent } from './assistant-dialog.component';
import { MessageInput } from './message-input/message-input.component';
import { FormsModule } from '@angular/forms';
import {
  CLIPBOARD_OPTIONS,
  MarkdownModule,
  MARKED_OPTIONS,
  MarkedOptions,
  MarkedRenderer,
} from 'ngx-markdown';
import { OptionsDropdown } from './options-dropdown/options-dropdown.component';
import { ClipboardButton } from './clipboard-button/clipboard-button.component';
import { LottieComponent } from 'ngx-lottie';
import { MessageSuggestions } from './message-suggestions/message-suggestions.component';
import { ResolutionFeedbackComponent } from './resolution-feedback/resolution-feedback.component';

function markedOptionsFactory(): MarkedOptions {
  const renderer = new MarkedRenderer();

  renderer.link = function ({
    href,
    title,
    tokens,
  }: {
    href: string;
    title?: string | null;
    tokens: any;
  }) {
    const titleAttr = title ? ` title="${title}"` : '';
    const text = this.parser.parseInline(tokens);
    return `<a href="${href}"${titleAttr} target="_blank" rel="noopener noreferrer">${text}</a>`;
  };

  return {
    renderer,
    gfm: true,
    breaks: false,
    pedantic: false,
  };
}

@NgModule({
  declarations: [
    AssistantDialogComponent,
    OptionsDropdown,
    MessageSuggestions,
    MessageInput,
    ClipboardButton,
    ResolutionFeedbackComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    LottieComponent,
    MarkdownModule.forRoot({
      clipboardOptions: {
        provide: CLIPBOARD_OPTIONS,
        useValue: {
          buttonComponent: ClipboardButton,
        },
      },
      markedOptions: { provide: MARKED_OPTIONS, useFactory: markedOptionsFactory },
    }),
  ],
  exports: [AssistantDialogComponent],
})
export class AssistantDialogModule {}
