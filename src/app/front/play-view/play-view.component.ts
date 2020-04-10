import { Component, ElementRef, ViewChild } from "@angular/core";
import { ContentRungModelService } from "../../model/content/content-rung-model.service.ts";
import { GameSetupService } from "../../shared/game-setup/game-setup.service";
import { Leg } from "../../shared/rung-generator/rung-util";
@Component({
  selector: "app-play-view",
  templateUrl: "./play-view.component.html",
  styleUrls: [
    "./play-view.component.scss"
  ]
})
export class PlayViewComponent {
    private played: boolean = false;
    constructor(private contentRungModelService: ContentRungModelService,
                private gameSetupService: GameSetupService) {
        this.contentRungModelService
          .get(15)
          .subscribe(); 
    }

    getList(): Leg[] {
        console.log("DDDD", this.gameSetupService.getLegs());
        return this.gameSetupService.getLegs();
    }

    play(): void {
        this.played = true;
    }

    isPlayed(): boolean {
        return this.played;
    }
}
