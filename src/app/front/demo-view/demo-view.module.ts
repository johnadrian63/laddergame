import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";

import { DemoViewComponent } from "./demo-view.component";
import { DemoViewRouteModule } from "./demo-view-route.module";
import { GameSetupModule } from "../../shared/game-setup/game-setup.module";
import { DemoStartViewComponent } from "./demo-start-view/demo-start-view.component";
import { RungViewerAppModule } from "../../shared/rung-viewer-app/rung-viewer-app.module";

@NgModule({
    imports: [
        CommonModule,
        NgbModule,
        FormsModule,
        GameSetupModule,
        DemoViewRouteModule,
        RungViewerAppModule,
    ],
    declarations: [DemoViewComponent, DemoStartViewComponent],
})
export class DemoViewModule { }
