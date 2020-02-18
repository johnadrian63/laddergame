import { NgModule } from "@angular/core";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { RungGeneratorModule } from "../shared/rung-generator/rung-generator.module";
import { PlayRouteModule } from "./play-route.module";
import { PlayComponent } from "./play.component";

@NgModule({
  imports: [
    NgbModule,
    RungGeneratorModule,
    PlayRouteModule,
  ],
  declarations: [
    PlayComponent
  ],
  providers: [
  ],
})
export class PlayModule {}
