import * as _ from "lodash";
import { Component, ElementRef, ViewChild } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { ContentRungModelService } from "../../model/content/content-rung-model.service.ts";
import { GameSetupService } from "../../shared/game-setup/game-setup.service";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { Rung } from "../../model/types/rung";

@Component({
  selector: "app-play-view",
  templateUrl: "./play-view.component.html",
  styleUrls: [
    "./play-view.component.scss"
  ]
})
export class PlayViewComponent {
    private played: boolean = false;
    private hashKey: string;
    private rung: Rung;
    constructor(private contentRungModelService: ContentRungModelService,
                private gameSetupService: GameSetupService,
                private route: ActivatedRoute) {
        this.initialize();
    }

    private initialize(): void {
        this.hashKey = this.route.snapshot.paramMap.get("hashKey");
        this.contentRungModelService.getByHashKey(this.hashKey)
            .subscribe((rung: Rung) => {
                this.rung = rung;
            });

    }

    getList(): Leg[] {
        return this.gameSetupService.getLegs();
    }

    getRung(): Rung {
        return this.rung;
    }

    getRungNodes(): RungContainer[] {
        return _.get(this.getRung(), "rungNodes");
    }

    play(): void {
        this.played = true;
    }

    isPlayed(): boolean {
        return this.played;
    }
}
