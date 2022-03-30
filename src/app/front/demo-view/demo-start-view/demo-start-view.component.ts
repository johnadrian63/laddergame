import { Component, ElementRef, ViewChild, OnInit } from "@angular/core";
import { RungLegData } from "./../../../model/types/rung";
import { RungGeneratorService } from "./../../../shared/rung-generator/rung-generator.service";
import { GameSetupService } from "./../../../shared/game-setup/game-setup.service";
import { Leg, RungContainer } from "./../../../shared/rung-generator/rung-util";
import { ActivatedRoute, Router, NavigationEnd } from "@angular/router";
import { isRoute } from "../../route";
import { RungViewerAppService } from "../../../shared/rung-viewer-app/rung-viewer-app.service";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { LocationStrategy } from "@angular/common";

@Component({
    selector: "app-demo-start-view",
    templateUrl: "./demo-start-view.component.html",
    styleUrls: ["./demo-start-view.component.scss"],
})
export class DemoStartViewComponent implements OnInit {
    @ViewChild("confirmExitContent", { static: false })
    confirmExitContent: NgbModal;
    played: boolean = false;
    constructor(
        private gameSetupService: GameSetupService,
        private rungViewerAppService: RungViewerAppService,
        private modalService: NgbModal,
        private router: Router,
        private route: ActivatedRoute,
        private location: LocationStrategy
    ) {}

    ngOnInit(): void {
        this.location.onPopState(() => {
            // set isBackButtonClicked to true.
            alert(12312312);
            history.pushState(null, null, window.location.href);
        });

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
        if (this.rungViewerAppService.isCompleted()) {
            this.exit();
            return;
        }
        if (this.rungViewerAppService.isPlaying()) {
            this.modalService.open(this.confirmExitContent, {
                centered: true,
            });
            return;
        }
        this.router.navigate(["/play"]);
    }

    exit(): void {
        if (
            this.rungViewerAppService.isPlaying() ||
            this.rungViewerAppService.isCompleted()
        ) {
            this.gameSetupService.reset();
        }
        this.router.navigate(["/play"]);
    }

    completed(): void {
        // alert("DALERT");
    }
}
