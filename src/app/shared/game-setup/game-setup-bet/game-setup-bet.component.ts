import { Component, ElementRef, ViewChild } from "@angular/core";
import { GameSetupService } from "../game-setup.service";
import { LegItem } from "../../../model/types/leg-item";

@Component({
    selector: "app-game-setup-bet",
    templateUrl: "./game-setup-bet.component.html",
    styleUrls: [
        "./game-setup-bet.component.scss"
    ]
})
export class GameSetupBetComponent {
    constructor(private gameSetupService: GameSetupService) {
    }

    getList(): LegItem[] {
        return this.gameSetupService.getLegs();
    }

    private reset(): void {
    }
}
