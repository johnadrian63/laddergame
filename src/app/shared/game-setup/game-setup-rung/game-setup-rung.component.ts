import { Component, ElementRef, ViewChild } from "@angular/core";
import { GameSetupService } from "../game-setup.service";
import { Leg, RungContainer } from "../../../shared/rung-generator/rung-util";

@Component({
    selector: "app-game-setup-rung",
    templateUrl: "./game-setup-rung.component.html",
    styleUrls: ["./game-setup-rung.component.scss"],
})
export class GameSetupRungComponent {
    constructor(private gameSetupService: GameSetupService) {}

    getLegs(): Leg[] {
        return this.gameSetupService.getLegs();
    }

    getRungs(): RungContainer[] {
        console.log(
            "this.gameSetupService.getGeneratedRungs()",
            this.gameSetupService.getGeneratedRungs()
        );
        return this.gameSetupService.getGeneratedRungs();
    }

    hasRungs(): boolean {
        return this.gameSetupService.hasRungs();
    }

    isLegModified(): boolean {
        return this.gameSetupService.isLegModified();
    }
}
