import { Component, ElementRef, ViewChild, OnInit } from "@angular/core";
import { RungLegData } from "./../../../model/types/rung";
import { RungGeneratorService } from "./../../../shared/rung-generator/rung-generator.service";
import { GameSetupService } from "./../../../shared/game-setup/game-setup.service";
import { Leg, RungContainer } from "./../../../shared/rung-generator/rung-util";
import { ActivatedRoute, Router, NavigationEnd } from "@angular/router";
import { isRoute } from "../../route";

@Component({
    selector: "app-demo-start-view",
    templateUrl: "./demo-start-view.component.html",
    styleUrls: ["./demo-start-view.component.scss"],
})
export class DemoStartViewComponent implements OnInit {
    played: boolean = false;
    constructor(
        private gameSetupService: GameSetupService,
        private router: Router,
        private route: ActivatedRoute
    ) {}

    ngOnInit(): void {
        if (!this.hasLegs()) {
            this.router.navigate(["/play"]);
        }
    }

    getLegs(): Leg[] {
        return this.gameSetupService.getLegs();
    }

    hasLegs() {
        return this.gameSetupService.hasLegs();
    }

    getRungContainers(): RungContainer[] {
        return this.gameSetupService.getGeneratedRungs();
    }

    back(): void {
        this.router.navigate(["/play"]);
    }
}
