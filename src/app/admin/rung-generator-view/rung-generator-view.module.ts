import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { RungGeneratorViewRouteModule } from "./rung-generator-view-route.module";
import { RungGeneratorViewComponent } from "./rung-generator-view.component";
import { RungGeneratorViewService } from "./rung-generator-view.service";
import { GameSetupModule } from "../../shared/game-setup/game-setup.module";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        RungGeneratorViewRouteModule,
        GameSetupModule
    ],
    declarations: [
        RungGeneratorViewComponent
    ],
    exports: [
        RungGeneratorViewComponent
    ],
    providers: [
        RungGeneratorViewService
    ],
})
export class RungGeneratorViewModule {}

