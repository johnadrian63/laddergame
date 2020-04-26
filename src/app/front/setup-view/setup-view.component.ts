import * as _ from "lodash";
import { Component, ElementRef, ViewChild, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { GameSetupStateService } from "../../shared/game-setup/game-setup-state.service";
import { GameSetupService } from "../../shared/game-setup/game-setup.service";
import { IdentityService } from "../../model/site/identity.service";

@Component({
    selector: "app-setup-view",
    templateUrl: "./setup-view.component.html",
    styleUrls: [
        "./setup-view.component.scss"
    ]
})
export class SetupViewComponent implements OnInit {
    color: string;
    private hashKey: string;
    constructor(private gameSetupStateService: GameSetupStateService,
                private gameSetupService: GameSetupService,
                private identityService: IdentityService,
                private route: ActivatedRoute,
                private router: Router) {
        this.hashKey = _.get(this.route.snapshot.params, "hashKey");
    }

    ngOnInit() {
        this.initializeSubscribers();
    }

    private initializeSubscribers(): void {
        this.route.params
            .subscribe((params) => {
                this.hashKey = _.get(this.route.snapshot.params, "hashKey");
                this.reset();
            });
    }

    private reset(): void {
        if (this.hashKey) {
            return;
        }
        this.gameSetupService.reset();
    }
    
    getHashKey(): string {
        return this.hashKey;
    }

    isStepGenerateRungs(): boolean {
        return this.gameSetupStateService.isStepGenerateRungs();
    }

    isStepPreviewDetails(): boolean {
        return this.gameSetupStateService.isStepPreviewDetails();
    }

    getClass(): string {
        if (this.isStepGenerateRungs()) {
            return "col-lg-12";
        }

        if (this.isStepPreviewDetails()) {
            return "col-lg-10 offset-lg-1";
        }

        return "col-lg-6 offset-lg-3";
    }

    onSaved(): void {
        this.router.navigate([`/play/list`]);
    }

    getAccountId(): number {
        return this.identityService.getAccountId();
    }
}
