import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";

import { RungCellModule } from "./rung-cell/rung-cell.module";
import { RungGeneratorService } from "./rung-generator.service";
import { RungGeneratorComponent } from "./rung-generator.component";
import { IdeogramPickerModule } from "../ideogram-picker/ideogram-picker.module";

@NgModule({
    imports: [
        NgbModule,
        CommonModule,
        FormsModule,
        RungCellModule,
        IdeogramPickerModule,
    ],
    declarations: [
        RungGeneratorComponent
    ],
    exports: [
        RungGeneratorComponent
    ],
    providers: [
        RungGeneratorService
    ],
    bootstrap: [
        RungGeneratorComponent
    ]
})
export class RungGeneratorModule { }
