import * as _ from "lodash";
import { Component, ElementRef, ViewChild, OnInit } from "@angular/core";
import { GameSetupService } from "../game-setup.service";
import { LegItem } from "../../../model/types/leg-item";

@Component({
  selector: "app-game-setup-leg",
  templateUrl: "./game-setup-leg.component.html",
  styleUrls: [
    "./game-setup-leg.component.scss"
  ]
})
export class GameSetupLegComponent implements OnInit {
    @ViewChild("currentNameInput", {static: false}) currentNameInput: ElementRef;
    private currentColor: string;
    private currentName: string;
    constructor(private gameSetupService: GameSetupService) {
        this.gameSetupService.setDebugMode(false);
        this.initialize();
    }

    private initialize(): void {
    }

    private reset(): void {
        this.currentName = "";
        this.currentColor = "";
        this.currentNameInput.nativeElement.focus();
    }

    getLegs(): LegItem[] {
        return this.gameSetupService.getLegs();
    }

    getTotalLegs(): number {
        return this.gameSetupService.getTotalLegs();
    }

    addLeg(): void {
        this.gameSetupService.addLeg({
            name: this.getCurrentName(),
            lineColor: this.getCurrentColor()
        }).subscribe(() => {
            this.reset();
        }, error => {
            console.error("ERROR", error);
        });
    }

    removeLeg(player: LegItem): void {
        this.gameSetupService.removeLeg(player.id)
        .subscribe();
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

    ngOnInit() {

    }
}
