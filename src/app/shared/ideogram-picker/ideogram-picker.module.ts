import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { IdeogramPickerComponent } from "./ideogram-picker.component";
import { IdeogramDisplayComponent } from "./ideogram-display/ideogram-display.component";
import { IdeogramPickerService } from "./ideogram-picker.service";

@NgModule({
    declarations: [
        IdeogramPickerComponent,
        IdeogramDisplayComponent,
    ],
    imports: [
        NgbModule,
        CommonModule,
        FormsModule,
    ],
    exports: [
        IdeogramPickerComponent,
        IdeogramDisplayComponent,
    ],
    providers: [
        IdeogramPickerService
    ],
    bootstrap: [
        IdeogramPickerComponent
    ]
})
export class IdeogramPickerModule {}
