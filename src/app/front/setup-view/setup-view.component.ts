import { Component, ElementRef, ViewChild } from "@angular/core";
import { Router } from "@angular/router";
import { GameSetupStateService } from "../../shared/game-setup/game-setup-state.service";
import { IdentityService } from "../../model/site/identity.service";

@Component({
    selector: "app-setup-view",
    templateUrl: "./setup-view.component.html",
    styleUrls: [
        "./setup-view.component.scss"
    ]
})
export class SetupViewComponent {
    color: string;
    constructor(private gameSetupStateService: GameSetupStateService,
                private identityService: IdentityService,
                private router: Router) {
    }

    isStepGenerateRungs(): boolean {
        return this.gameSetupStateService.isStepGenerateRungs();
    }

    onSaved(): void {
        this.router.navigate([`/play/list`]);
    }

    getAccountId(): number {
        return this.identityService.getAccountId();
    }
}
