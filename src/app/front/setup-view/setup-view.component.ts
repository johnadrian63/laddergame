import { Component, ElementRef, ViewChild } from "@angular/core";
import { GameSetupStateService } from "../../shared/game-setup/game-setup-state.service";

@Component({
  selector: "app-setup-view",
  templateUrl: "./setup-view.component.html",
  styleUrls: [
    "./setup-view.component.scss"
  ]
})
export class SetupViewComponent {
    color: string;
    constructor(private gameSetupStateService: GameSetupStateService) {
    }

    isStepGenerateRungs(): boolean {
        return this.gameSetupStateService.isStepGenerateRungs();
    }

}
