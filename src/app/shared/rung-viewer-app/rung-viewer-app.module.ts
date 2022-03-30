import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule } from "@angular/common";
import { RungGeneratorModule } from "../rung-generator/rung-generator.module";
import { TokenListViewerModule } from "../token-list-viewer/token-list-viewer.module";
import { BuyWallModule } from "../buy-wall/buy-wall.module";
import { LoadingModule } from "../loading/loading.module";
import { RungViewerAppComponent } from "./rung-viewer-app.component";
import { RungViewerAppService } from "./rung-viewer-app.service";
import { IdeogramPickerModule } from "../ideogram-picker/ideogram-picker.module";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        RouterModule,
        RungGeneratorModule,
        LoadingModule,
        TokenListViewerModule,
        BuyWallModule,
        IdeogramPickerModule,
    ],
    declarations: [RungViewerAppComponent],
    exports: [RungViewerAppComponent],
    providers: [RungViewerAppService],
})
export class RungViewerAppModule {}
