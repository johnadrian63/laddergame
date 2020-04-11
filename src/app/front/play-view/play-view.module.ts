import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { RungGeneratorModule } from "../../shared/rung-generator/rung-generator.module";
import { GameSetupModule } from "../../shared/game-setup/game-setup.module";
import { SiteModule } from "../../model/site/site.module";
import { ContentModule } from "../../model/content/content.module";
import { RungListAppModule } from "../../shared/rung-list-app/rung-list-app.module";
import { PlayViewRouteModule } from "./play-view-route.module";
import { PlayViewComponent } from "./play-view.component";
import { PlayViewListComponent } from "./play-view-list/play-view-list.component";

@NgModule({
    imports: [
        NgbModule,
        CommonModule,
        ContentModule,
        SiteModule,
        GameSetupModule,
        RungGeneratorModule,
        PlayViewRouteModule,
        RungListAppModule,
    ],
    declarations: [
        PlayViewComponent,
        PlayViewListComponent,
    ]
})
export class PlayViewModule {}
