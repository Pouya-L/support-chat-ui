import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { HelpButtonComponent } from "./help-button.component";
import { RouterModule } from "@angular/router";
import { AssistantDialogModule } from "../assistant-dialog/assistant-dialog.module";

@NgModule({
    declarations: [HelpButtonComponent],
    imports: [CommonModule, RouterModule, AssistantDialogModule],
    exports: [HelpButtonComponent],
})
export class HelpButtonModule {}
