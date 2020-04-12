import * as _ from "lodash";
import { 
    Component, 
    ElementRef, 
    ViewChild, 
    OnInit,
    OnDestroy,
    Input,
    Output,
    EventEmitter
} from "@angular/core";
import { throwError } from "rxjs";
import { flatMap, finalize, catchError } from "rxjs/operators";
import { GameSetupService } from "./game-setup.service";
import { GameSetupStateService } from "./game-setup-state.service";
import { RungGeneratorService } from "../rung-generator/rung-generator.service";
import { Leg } from "../rung-generator/rung-util";
import { IdentityRungModelService } from "../../model/identity/identity-rung-model.service";
import { ContentRungModelService } from "../../model/content/content-rung-model.service";
import { Rung, LegRungMatch } from "../../model/types/rung";
import { NgbPopover, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";

@Component({
    selector: "app-game-setup",
    templateUrl: "./game-setup.component.html",
    styleUrls: [
        "./game-setup.component.scss"
    ]
})
export class GameSetupComponent implements OnInit, OnDestroy {
    @ViewChild("proceedConfirmPopover", {static: false}) proceedConfirmPopover: NgbPopover;
    @ViewChild("saveConfirmPopover", {static: false}) saveConfirmPopover: NgbPopover;
    @Input() accountId: number;
    @Output() onSaved: EventEmitter<Rung> = new EventEmitter<Rung>();
    constructor(private gameSetupStateService: GameSetupStateService,
                private gameSetupService: GameSetupService,
                private rungGeneratorService: RungGeneratorService,
                private identityRungModelService: IdentityRungModelService,
                private contentRungModelService: ContentRungModelService) {
    }

    ngOnInit() {
        this.gameSetupService.setDebugMode(false);
    }

    ngOnDestroy() {
        this.gameSetupStateService.gotoFirstStep();
        this.gameSetupService.setDescription(undefined);        
    }

    getTotalLegs(): number {
        return this.gameSetupService.getTotalLegs();
    }

    isStepLeg(): boolean {
        return this.gameSetupStateService.isStepLeg();
    }

    isStepBet(): boolean {
        return this.gameSetupStateService.isStepBet();
    }

    isStepGenerateRungs(): boolean {
        return this.gameSetupStateService.isStepGenerateRungs();
    }

    isStepPreviewDetails(): boolean {
        return this.gameSetupStateService.isStepPreviewDetails();
    }

    isValidLegs(): boolean {
        return this.gameSetupService.isValidLegs();
    }

    isValidBets(): boolean {
        return this.gameSetupService.isValidBets();
    }

    hasError(): boolean {
        return !this.isValidLegs() || !this.isValidBets();
    }

    goNext(): void {
        const currentStep = this.gameSetupStateService.getCurrentStep();
        if (this.isStepGenerateRungs() 
            && (!this.gameSetupService.hasRungs() || this.gameSetupService.isLegModified())) {
            this.proceedConfirmPopover.open();
            return;
        }

        if (currentStep >= GameSetupStateService.STEP_PREVIEW_DETAILS) {
            return;
        }
        this.gameSetupStateService.goNextStep(currentStep + 1);
    }

    goBack(): void {
        const currentStep = this.gameSetupStateService.getCurrentStep();
        if (currentStep <= GameSetupStateService.STEP_LEG) {
            return;
        }
        this.gameSetupStateService.goNextStep(currentStep - 1);
    }

    getCurrentStep(): number {
        return this.gameSetupStateService.getCurrentStep();
    }

    isLegModified(): boolean {
        return this.gameSetupService.isLegModified();
    }

    draw(): void {
        this.gameSetupService.draw();
    }

    isDebugMode(): boolean {
        return this.gameSetupService.isDebugMode();
    }

    getAccountId(): number {
        return this.accountId;
    }

    closeSavePopover(): void {
        const popover = this.saveConfirmPopover;
        if (!popover) {
            return;
        }
        popover.close();
    }

    openSavePopover(): void {
        const popover = this.saveConfirmPopover;
        if (!popover) {
            return;
        }
        popover.open();
    }

    save(): void{
        this.closeSavePopover();
        if (!this.gameSetupService.hasDescription()) {
            this.openSavePopover();
            return;
        }
        
        const rungParams = {
            accountId: this.getAccountId(),
            description: this.gameSetupService.getDescription(),
            rungNodes: this.gameSetupService.getGeneratedRungs()
        };

        this.gameSetupStateService.setLoading(true);
        this.identityRungModelService.post(rungParams)
            .pipe(flatMap((rung: Rung) => {
                const rungId = _.get(rung, "rungId");
                const legParams = {
                    legs: this.gameSetupService.getParsedLegs()
                };
                return this.identityRungModelService.postLeg(rungId, legParams)
            }), finalize(() => {
                this.contentRungModelService.deleteCache();
                this.gameSetupStateService.setLoading(false);
            }), catchError((error) => {
                return throwError(error);
            }))
            .subscribe((rung) => {
                this.onSaved.emit(undefined);
                this.gameSetupService.reset(); 
            });
    }
    
    isLoading(): boolean {
        return this.gameSetupStateService.isLoading();
    }
}
