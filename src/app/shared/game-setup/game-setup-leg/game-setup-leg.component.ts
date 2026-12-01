import { Component, ElementRef, ViewChild, OnInit } from "@angular/core";

import { GameSetupService } from "../game-setup.service";
import { Leg } from "../../../shared/rung-generator/rung-util";

@Component({
    selector: "app-game-setup-leg",
    templateUrl: "./game-setup-leg.component.html",
    styleUrls: ["./game-setup-leg.component.scss"],
})
export class GameSetupLegComponent implements OnInit {
    @ViewChild("currentNameInput", { static: true })
    public currentNameInput!: ElementRef;
    private currentColor: string = "";
    private currentName: string = "";

    constructor(private gameSetupService: GameSetupService) {
        this.gameSetupService.setDebugMode(false);
    }

    ngOnInit() {
        this.initialize();
        this.initializeDefaultLegs();
    }

    private initialize(): void { }

    private initializeDefaultLegs(): void {
        if (this.gameSetupService.hasLegs()) {
            return;
        }
        this.addLeg();
        this.addLeg();
    }

    private reset(): void {
        this.currentName = "";
        this.currentColor = "";

        if (!this.currentNameInput) {
            return;
        }

        this.currentNameInput.nativeElement.focus();
    }

    getList(): Leg[] {
        return this.gameSetupService.getLegs();
    }

    getTotalLegs(): number {
        return this.gameSetupService.getTotalLegs();
    }

    addLeg(): void {
        this.gameSetupService
            .addLeg({
                name: this.getCurrentName(),
                color: this.getCurrentColor(),
            })
            .subscribe(
                () => {
                    this.reset();
                },
                (error) => {
                    console.error("ERROR", error);
                }
            );
    }

    removeLeg(leg: Leg): void {
        this.gameSetupService.removeLeg(leg).subscribe();
    }

    getCurrentColor(): string {
        return this.currentColor;
    }

    getCurrentName(): string {
        return this.currentName;
    }

    getAttributeName(namespace: string, name: string): string {
        return namespace + "-" + name;
    }

    isDebugMode(): boolean {
        return this.gameSetupService.isDebugMode();
    }

    getDataToString(): string {
        return this.gameSetupService.getDataToString();
    }
}
