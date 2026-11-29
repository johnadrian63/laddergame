import { Injectable } from "@angular/core";
@Injectable()
export class GameSetupStateService {
    static readonly STEP_LEG: number = 0;
    static readonly STEP_BET: number = 1;
    static readonly STEP_GENERATE_RUNGS: number = 2;
    static readonly STEP_PREVIEW_DETAILS: number = 3;
    private loading: boolean = false;
    private currentStep: number = GameSetupStateService.STEP_LEG;

    constructor() {
    }

    isStepLeg(): boolean {
        return this.currentStep === GameSetupStateService.STEP_LEG;
    }

    isStepBet(): boolean {
        return this.currentStep === GameSetupStateService.STEP_BET;
    }

    isStepGenerateRungs(): boolean {
        return this.currentStep === GameSetupStateService.STEP_GENERATE_RUNGS;
    }

    isStepPreviewDetails(): boolean {
        return this.currentStep === GameSetupStateService.STEP_PREVIEW_DETAILS;
    }

    goNextStep(step: number): void {
        this.currentStep = step;
    }

    getCurrentStep(): number {
        return this.currentStep;
    }

    gotoFirstStep(): void {
        this.goNextStep(GameSetupStateService.STEP_LEG);
    }

    isLoading(): boolean {
        return this.loading;
    }

    setLoading(loading: boolean): void {
        this.loading = loading;
    }
}


