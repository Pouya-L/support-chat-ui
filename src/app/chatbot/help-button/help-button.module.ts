import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { HelpButtonComponent } from './help-button.component';
import { RouterModule } from '@angular/router';
import { AssistantDialogModule } from '../assistant-dialog/assistant-dialog.module';
import { NgOptimizedImage } from '@angular/common';

@NgModule({
  declarations: [HelpButtonComponent],
  imports: [CommonModule, RouterModule, AssistantDialogModule, NgOptimizedImage],
  exports: [HelpButtonComponent],
})
export class HelpButtonModule {}
