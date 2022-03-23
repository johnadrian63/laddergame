import { Component, ElementRef, ViewChild } from "@angular/core";
import { RungLegData } from "./../../model/types/rung";
import { RungGeneratorService } from "./../../shared/rung-generator/rung-generator.service";
import { GameSetupService } from "./../../shared/game-setup/game-setup.service";
import { Leg, RungContainer } from "./../../shared/rung-generator/rung-util";

@Component({
    selector: "app-demo-view",
    templateUrl: "./demo-view.component.html",
    styleUrls: ["./demo-view.component.scss"],
})
export class DemoViewComponent {
    played: boolean = false;
    constructor(private gameSetupService: GameSetupService) {}

    onPlay(): void {
        this.played = true;
        console.log("ASDASDASD", this.gameSetupService.getLegs());
        console.log("ASDASDASD", this.gameSetupService.getGeneratedRungs());
        setTimeout(() => {
            this.played = true;
        }, 2500);
    }

    isPlayed(): boolean {
        return this.played;
    }

    getLegs(): Leg[] {
        return this.gameSetupService.getLegs();
    }

    getRungContainers(): RungContainer[] {
        return this.gameSetupService.getGeneratedRungs();
    }
}
