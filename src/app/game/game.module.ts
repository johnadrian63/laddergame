import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { RungGeneratorModule } from "../shared/rung-generator/rung-generator.module";
import { GameRouteModule } from "./game-route.module";
import { GameComponent } from "./game.component";

@NgModule({
  declarations: [
    GameComponent
  ],
  imports: [
    NgbModule,
    CommonModule,
    FormsModule,
    RungGeneratorModule,
    GameRouteModule,
  ],
  providers: [
  ],
})
export class GameModule {}
