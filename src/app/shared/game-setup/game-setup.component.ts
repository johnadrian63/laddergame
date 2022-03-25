import * as _ from "lodash";
import {
    Component,
    ElementRef,
    ViewChild,
    OnInit,
    OnDestroy,
    Input,
    Output,
    EventEmitter,
} from "@angular/core";
import { GameSetupService } from "./game-setup.service";
import { GameSetupStateService } from "./game-setup-state.service";
import { RungGeneratorService } from "../rung-generator/rung-generator.service";
import { Rung, LegRungMatch } from "../../model/types/rung";
import { ContentRungModelService } from "../../model/content/content-rung-model.service";
import { NgbPopover, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { isUndefined } from "lodash";

@Component({
    selector: "app-game-setup",
    templateUrl: "./game-setup.component.html",
    styleUrls: ["./game-setup.component.scss"],
})
export class GameSetupComponent implements OnInit, OnDestroy {
    @ViewChild("proceedConfirmPopover", { static: false })
    proceedConfirmPopover: NgbPopover;

    @ViewChild("saveConfirmPopover", { static: false })
    saveConfirmPopover: NgbPopover;
    @Input() accountId: number;
    @Input() hashKey: string;
    @Output() onSaved: EventEmitter<Rung> = new EventEmitter<Rung>();
    constructor(
        private contentRungModelService: ContentRungModelService,
        private gameSetupStateService: GameSetupStateService,
        private gameSetupService: GameSetupService,
        private rungGeneratorService: RungGeneratorService
    ) {}

    ngOnInit() {
        this.gameSetupService.setDebugMode(false);
        this.initializeByHashKey();
    }

    ngOnDestroy() {
        this.gameSetupStateService.gotoFirstStep();
        this.gameSetupService.setDescription(undefined);
        this.gameSetupService.setError(undefined);
    }

    private initializeByHashKey(): void {
        if (!this.hasHashKey()) {
            return;
        }
        this.gameSetupService.initializeByHashKey(this.getHashKey());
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
        if (
            this.isStepGenerateRungs() &&
            (!this.gameSetupService.hasRungs() ||
                this.gameSetupService.isLegModified())
        ) {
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

    randomize(): void {
        this.gameSetupService.draw();
        this.gameSetupService.randomizeLegs();
    }

    isDebugMode(): boolean {
        return this.gameSetupService.isDebugMode();
    }

    getAccountId(): number {
        return this.accountId;
    }

    hasAccountId(): boolean {
        return !isUndefined(this.getAccountId());
    }

    getHashKey(): string {
        return this.hashKey;
    }

    hasHashKey(): boolean {
        return !isUndefined(this.hashKey);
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

    hasDescription(): boolean {
        return this.gameSetupService.hasDescription();
    }

    save(): void {
        this.closeSavePopover();

        if (!this.hasAccountId()) {
            this.onSaved.emit(undefined);
            return;
        }

        if (!this.hasDescription()) {
            this.openSavePopover();
            return;
        }

        const rungParams = {
            accountId: this.getAccountId(),
            description: this.gameSetupService.getDescription(),
            rungNodes: this.gameSetupService.getGeneratedRungs(),
        };

        this.gameSetupService.save(rungParams).subscribe((rung) => {
            this.onSaved.emit(undefined);
            this.gameSetupService.reset();
        });
    }

    isLoading(): boolean {
        return this.gameSetupStateService.isLoading();
    }
}
