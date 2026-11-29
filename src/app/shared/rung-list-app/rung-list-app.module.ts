import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { RungListAppComponent } from "./rung-list-app.component";
import { RungDetailAppComponent } from "./rung-detail-app/rung-detail-app.component";
import { RungListAppService } from "./rung-list-app.service";
import { GameStatusBadgeModule } from "../../shared/game-status-badge/game-status-badge.module";
import { IdeogramPickerModule } from "../../shared/ideogram-picker/ideogram-picker.module";
import { LoadingModule } from "../../shared/loading/loading.module";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        RouterModule,
        CommonModule,
        GameStatusBadgeModule,
        IdeogramPickerModule,
        LoadingModule,
    ],
    declarations: [
        RungListAppComponent,
        RungDetailAppComponent,
    ],
    providers: [
        RungListAppService
    ],
    exports: [
        RungListAppComponent,
        RungDetailAppComponent,
    ],
    bootstrap: [
        RungListAppComponent,
        RungDetailAppComponent,
    ]
})
export class RungListAppModule {}
