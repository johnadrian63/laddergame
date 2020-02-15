import { Component, ElementRef, ViewChild } from "@angular/core";
import { GameSetupService } from "./game-setup.service";
import { Player } from "../../model/types/player";
import { GameSetupStateService } from "./game-setup-state.service";

@Component({
    selector: "app-game-setup",
    templateUrl: "./game-setup.component.html",
    styleUrls: [
        "./game-setup.component.scss"
    ]
})
export class GameSetupComponent {
    constructor(private gameSetupStateService: GameSetupStateService,
                private gameSetupService: GameSetupService) {
        this.gameSetupService.setDebugMode(true);
    }

    getTotalPlayers(): number {
        return this.gameSetupService.getTotalPlayers();
    }

    isStepPlayer(): boolean {
        return this.gameSetupStateService.isStepPlayer();
    }

    isStepBet(): boolean {
        return this.gameSetupStateService.isStepBet();
    }

    goNext(): void {
        const currentStep = this.gameSetupStateService.getCurrentStep();
        this.gameSetupStateService.goNextStep(currentStep + 1);
    }

    goBack(): void {
        const currentStep = this.gameSetupStateService.getCurrentStep();
        this.gameSetupStateService.goNextStep(currentStep - 1);
    }

    getCurrentStep(): number {
        return this.gameSetupStateService.getCurrentStep();
    }

    isDebugMode(): boolean {
        return this.gameSetupService.isDebugMode();
    }
}
