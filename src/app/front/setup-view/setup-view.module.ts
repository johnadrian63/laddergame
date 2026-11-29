import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { ColorPickerModule } from "ngx-color-picker";
import { GameSetupModule } from "../../shared/game-setup/game-setup.module";
import { SetupViewRouteModule } from "./setup-view-route.module";
import { SetupViewComponent } from "./setup-view.component";

@NgModule({
    imports: [
        NgbModule,
        CommonModule,
        FormsModule,
        ColorPickerModule,
        GameSetupModule,
        SetupViewRouteModule
    ],
    declarations: [
        SetupViewComponent
    ]
})
export class SetupViewModule {}
