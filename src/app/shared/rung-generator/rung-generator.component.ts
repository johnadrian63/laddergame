import * as _ from "lodash";
import { Component, Input, OnInit, OnDestroy } from "@angular/core";
import {
    RungCell
} from "./rung-util";
import { Player } from "../../model/types/player";
import { RungGeneratorService } from './rung-generator.service';
import { RungGeneratorStateService } from './rung-generator.state.service';
@Component({
    selector: "app-rung-generator",
    templateUrl: "./rung-generator.component.html",
    styleUrls: [
        "./rung-generator.component.scss"
    ]
})
export class RungGeneratorComponent implements OnInit, OnDestroy {
    @Input() players: Player[] = [];
    private currentList: RungCell[][];
    constructor(private rungGeneratorService: RungGeneratorService,
                private rungGeneratorStateService: RungGeneratorStateService) {

    }

    private initialize(): void {
        const TOTAL_PLAYERS = 10;
        const TOTAL_ROWS = 20;
        this.rungGeneratorService.generateRungs(TOTAL_PLAYERS, TOTAL_ROWS)
            .subscribe((list: RungCell[][]) => {
                this.currentList = list;
                console.log("currentList", this.currentList);
                this.rungGeneratorStateService.initialize(this.currentList);
            });
    }

    isOn(row: number): boolean {
        return row === 1;
    }

    getList(): RungCell[][] {
        return this.currentList;
    }


    ngOnInit() {
        this.initialize();
    }

    ngOnDestroy() {
        this.rungGeneratorStateService.reset();
    }
}





