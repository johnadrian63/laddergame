import { Component, ElementRef, ViewChild } from "@angular/core";
import { GameSetupService } from "../game-setup.service";
import { Leg } from "../../../shared/rung-generator/rung-util";

@Component({
  selector: "app-game-setup-rung",
  templateUrl: "./game-setup-rung.component.html",
  styleUrls: [
    "./game-setup-rung.component.scss"
  ]
})
export class GameSetupRungComponent {
    constructor(private gameSetupService: GameSetupService) {

    }

    getList(): Leg[] {
        return this.gameSetupService.getLegs();
    }
}
