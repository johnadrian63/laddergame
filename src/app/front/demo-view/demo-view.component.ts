import { Component, ElementRef, ViewChild, OnInit } from "@angular/core";
import { RungLegData } from "./../../model/types/rung";
import { RungGeneratorService } from "./../../shared/rung-generator/rung-generator.service";
import { GameSetupService } from "./../../shared/game-setup/game-setup.service";
import { Leg, RungContainer } from "./../../shared/rung-generator/rung-util";
import { ActivatedRoute, Router, NavigationEnd } from "@angular/router";
import { isRoute } from "../route";

@Component({
    selector: "app-demo-view",
    templateUrl: "./demo-view.component.html",
    styleUrls: ["./demo-view.component.scss"],
})
export class DemoViewComponent implements OnInit {
    played: boolean = false;
    constructor(
        private gameSetupService: GameSetupService,
        private router: Router,
        private route: ActivatedRoute
    ) {}

    ngOnInit() {
        console.log("DDDDDASD SDASd");
    }

    /*     onPlay(): void {
        this.played = true;
        console.log("ASDASDASD", this.gameSetupService.getLegs());
        console.log("ASDASDASD", this.gameSetupService.getGeneratedRungs());
        setTimeout(() => {
            this.played = true;
        }, 2500);
    } */

    isPlayed(): boolean {
        return this.played;
    }

    onSaved(): void {
        this.router.navigate(["/play/start"]);
    }
}
