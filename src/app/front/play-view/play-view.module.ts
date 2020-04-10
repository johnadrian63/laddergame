import { NgModule } from "@angular/core";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { RungGeneratorModule } from "../../shared/rung-generator/rung-generator.module";
import { ContentModule } from "../../model/content/content.module";
import { PlayViewRouteModule } from "./play-view-route.module";
import { PlayViewComponent } from "./play-view.component";

@NgModule({
    imports: [
        NgbModule,
        RungGeneratorModule,
        PlayViewRouteModule,
        ContentModule,
    ],
    declarations: [
        PlayViewComponent
    ]
})
export class PlayViewModule {}
