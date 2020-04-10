import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { RungGeneratorModule } from "../../shared/rung-generator/rung-generator.module";
import { ContentModule } from "../../model/content/content.module";
import { PlayViewRouteModule } from "./play-view-route.module";
import { PlayViewComponent } from "./play-view.component";

@NgModule({
    imports: [
        NgbModule,
        CommonModule,
        RungGeneratorModule,
        PlayViewRouteModule,
        ContentModule,
    ],
    declarations: [
        PlayViewComponent
    ]
})
export class PlayViewModule {}
