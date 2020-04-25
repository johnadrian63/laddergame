import { Component, ElementRef, ViewChild } from "@angular/core";
import { GameSetupService } from "../game-setup.service";
import { Leg } from "../../rung-generator/rung-util";
@Component({
  selector: "app-game-setup-preview-details",
  templateUrl: "./game-setup-preview-details.component.html",
  styleUrls: [
    "./game-setup-preview-details.component.scss"
  ]
})
export class GameSetupPreviewDetailsComponent {
    description: string = "";
    constructor(private gameSetupService: GameSetupService) {

    }

    onKeyUp(): void {
        this.gameSetupService.setDescription(this.description);
    }

    getList(): Leg[] {
        return this.gameSetupService.getLegs();
    }

    hasError(): boolean {
        return this.gameSetupService.hasError();
    }

    getDescription(): string {
        return this.gameSetupService.getDescription();
    }


}
