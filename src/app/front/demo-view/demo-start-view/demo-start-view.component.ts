import {
    Component,
    ElementRef,
    ViewChild,
    OnInit,
    OnDestroy,
} from "@angular/core";
import { RungGeneratorService } from "./../../../shared/rung-generator/rung-generator.service";
import { GameSetupService } from "./../../../shared/game-setup/game-setup.service";
import { Leg, RungContainer } from "../../../shared/rung-generator/rung-util";
import { SubscriptionAbstract } from "../../../core/subscription-abstract";
import { ActivatedRoute, Router } from "@angular/router";
import { isRoute } from "../../route";
import { RungViewerAppService } from "../../../shared/rung-viewer-app/rung-viewer-app.service";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { fromEvent } from "rxjs";
import { takeUntil } from "rxjs/operators";

@Component({
    selector: "app-demo-start-view",
    templateUrl: "./demo-start-view.component.html",
    styleUrls: ["./demo-start-view.component.scss"],
})
export class DemoStartViewComponent
    extends SubscriptionAbstract
    implements OnInit, OnDestroy
{
    @ViewChild("confirmExitContent", { static: false })
    confirmExitContent: NgbModal;
    played: boolean = false;
    constructor(
        private gameSetupService: GameSetupService,
        private rungViewerAppService: RungViewerAppService,
        private modalService: NgbModal,
        private router: Router,
        private route: ActivatedRoute
    ) {
        super();
    }

    ngOnInit(): void {
        if (!this.hasRungs()) {
            this.router.navigate(["/play"]);
            return;
        }
        this.initializeSubscribers();
    }

    ngOnDestroy() {
        this.destroySubscriptions();
    }

    private initializeSubscribers(): void {
        history.pushState(null, null, location.href);
        fromEvent(window, "popstate")
            .pipe(takeUntil(this.getDestroyInterceptor()))
            .subscribe(() => {
                this.back();
            });
    }

    getLegs(): Leg[] {
        return this.gameSetupService.getLegs();
    }

    hasLegs() {
        return this.gameSetupService.hasLegs();
    }

    hasRungs() {
        return this.gameSetupService.hasRungs();
    }

    getRungContainers(): RungContainer[] {
        return this.gameSetupService.getGeneratedRungs();
    }

    isPlaying(): boolean {
        return this.rungViewerAppService.isPlaying();
    }

    isCompleted(): boolean {
        return this.rungViewerAppService.isCompleted();
    }

    back(): void {
        if (this.isCompleted()) {
            this.exit();
            return;
        }
        if (this.isPlaying()) {
            history.pushState(null, null, location.href);
            this.modalService.open(this.confirmExitContent, {
                centered: true,
            });
            return;
        }
        this.router.navigate(["/play"]);
    }

    exit(): void {
        if (this.isPlaying() || this.isCompleted()) {
            this.gameSetupService.reset();
        }
        this.router.navigate(["/play"]);
    }

    completed(): void {}
}
