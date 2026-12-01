import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule } from "@angular/common";

import { LoadingModule } from "../loading/loading.module";
import { RungViewerAppService } from "./rung-viewer-app.service";
import { RungViewerAppComponent } from "./rung-viewer-app.component";
import { RungGeneratorModule } from "../rung-generator/rung-generator.module";
import { IdeogramPickerModule } from "../ideogram-picker/ideogram-picker.module";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        RouterModule,
        RungGeneratorModule,
        LoadingModule,
        IdeogramPickerModule,
    ],
    declarations: [RungViewerAppComponent],
    exports: [RungViewerAppComponent],
    providers: [RungViewerAppService],
})
export class RungViewerAppModule { }
