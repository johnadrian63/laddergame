import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { IdeogramPickerComponent } from "./ideogram-picker.component";
import { IdeogramPickerService } from "./ideogram-picker.service";

@NgModule({
    declarations: [
        IdeogramPickerComponent
    ],
    imports: [
        NgbModule,
        CommonModule,
        FormsModule,
    ],
    exports: [
        IdeogramPickerComponent
    ],
    providers: [
        IdeogramPickerService
    ],
    bootstrap: [
        IdeogramPickerComponent
    ]
})
export class IdeogramPickerModule {}
