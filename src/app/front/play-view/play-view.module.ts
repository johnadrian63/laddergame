import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { PlayViewRouteModule } from "./play-view-route.module";
import { PlayViewComponent } from "./play-view.component";
import { PlayViewListComponent } from "./play-view-list/play-view-list.component";
import { RungViewerAppModule } from "../../shared/rung-viewer-app/rung-viewer-app.module";
import { RungListAppModule } from "../../shared/rung-list-app/rung-list-app.module";

@NgModule({
    imports: [
        NgbModule,
        CommonModule,
        RungViewerAppModule,
        PlayViewRouteModule,
        RungListAppModule,
    ],
    declarations: [
        PlayViewComponent,
        PlayViewListComponent,
    ]
})
export class PlayViewModule {}
