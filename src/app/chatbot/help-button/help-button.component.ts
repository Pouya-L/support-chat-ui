import { Component, Input, OnInit } from '@angular/core';
import { AssistantService } from '../assistant-dialog/assistant-service';
import { MatDialog } from '@angular/material/dialog';
import { AssistantDialogComponent } from '../assistant-dialog/assistant-dialog.component';
import { NoopScrollStrategy } from '@angular/cdk/overlay';

@Component({
  selector: 'app-help-button',
  templateUrl: './help-button.component.html',
  styleUrls: ['./help-button.component.scss'],
  standalone: false,
})
export class HelpButtonComponent implements OnInit {
  @Input() small: boolean = false;

  isAssistantOpen: boolean = false;
  isAssistantHover: boolean = false;

  constructor(
    private assistantService: AssistantService,
    private dialog: MatDialog,
  ) {}

  ngOnInit() {
    // Button uses gradient backgrounds; no static launcher images to preload.
  }

  onHelpClick() {
    if (this.isAssistantOpen) {
      this.assistantService.dialogAddAppRef?.close();
      return;
    }

    this.isAssistantOpen = true;

    const config = (() => {
      if (this.small) {
        return {
          panelClass: 'assistant-dialog',
          width: '100dvw',
          height: 'calc(100dvh - 64px)',
          position: { bottom: '0' },
          enterAnimationDuration: '300ms',
          exitAnimationDuration: '300ms',
          disableClose: true,
          hasBackdrop: true,
          autoFocus: 'first-heading',
          data: { isSmall: true },
        };
      } else {
        const vh = window.innerHeight;

        const minVh = 400;
        const maxVh = 900;
        const clampedVh = Math.max(minVh, Math.min(maxVh, vh));

        const minHeight = 60;
        const maxHeight = 80;
        const dialogHeightValue =
          minHeight + ((clampedVh - minVh) / (maxVh - minVh)) * (maxHeight - minHeight);
        const dialogHeight = `${dialogHeightValue}dvh`;

        return {
          panelClass: 'assistant-dialog',
          width: '90dvw',
          maxWidth: '400px',
          height: dialogHeight,
          maxHeight: '675px',
          position: { bottom: '80px', right: '40px' },
          enterAnimationDuration: '300ms',
          exitAnimationDuration: '300ms',
          disableClose: true,
          hasBackdrop: false,
          autoFocus: 'dialog',
          scrollStrategy: new NoopScrollStrategy(),
          data: { isSmall: false },
        };
      }
    })();

    this.assistantService.dialogAddAppRef = this.dialog.open(AssistantDialogComponent, config);

    this.assistantService.dialogAddAppRef.afterClosed().subscribe(() => {
      this.isAssistantOpen = false;
    });
  }

  onHelpHover(hover: boolean) {
    this.isAssistantHover = hover;
  }
}
