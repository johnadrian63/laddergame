import { Component, ElementRef, ViewChild } from "@angular/core";
import { GameSetupService } from "../game-setup.service";

@Component({
    selector: "app-game-setup-debug",
    templateUrl: "./game-setup-debug.component.html",
    styleUrls: [
        "./game-setup-debug.component.scss"
    ]
})
export class GameSetupDebugComponent {
    constructor(private gameSetupService: GameSetupService) {
    }

    getTotalLegs(): number {
        return this.gameSetupService.getTotalLegs();
    }

    getDataToString(): string {
        return this.gameSetupService.getDataToString();
    }
}
