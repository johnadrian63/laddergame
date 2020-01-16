import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { GameRouteModule } from "./game-route.module";
import { GameComponent } from "./game.component";

@NgModule({
  declarations: [
    GameComponent
  ],
  imports: [
    NgbModule,
    FormsModule,
    GameRouteModule
  ],
  providers: [
  ],
})
export class GameModule {}
