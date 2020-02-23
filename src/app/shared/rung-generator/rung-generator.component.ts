import * as _ from "lodash";
import { Component, Input, OnInit, OnDestroy } from "@angular/core";
import {
    RungCell, RungContainer, MODE_ON
} from "./rung-util";
import { Player } from "../../model/types/player";
import { RungGeneratorService } from "./rung-generator.service";
import { RungState } from './rung-state';
@Component({
    selector: "app-rung-generator",
    templateUrl: "./rung-generator.component.html",
    styleUrls: [
        "./rung-generator.component.scss"
    ]
})
export class RungGeneratorComponent implements OnInit, OnDestroy {
    @Input() players: Player[] = [];
    private currentList: RungContainer[];
    constructor(private rungGeneratorService: RungGeneratorService) {

    }

    private initialize(): void {
        const TOTAL_PLAYERS = 13;
        const TOTAL_ROWS = 20;
        this.rungGeneratorService.generateRungs(TOTAL_PLAYERS, TOTAL_ROWS)
            .subscribe((list: RungContainer[]) => {
                this.currentList = list;
                console.log("currentList", this.currentList);

                const s1 = new RungState(this.currentList);
                const s2 = new RungState(this.currentList);
                const s3 = new RungState(this.currentList);
                const s4 = new RungState(this.currentList);
                const s5 = new RungState(this.currentList);
                const s6 = new RungState(this.currentList);

                s1.setColor("#1444cc");
                s1.go(1);

                s2.setColor("#2ce40d");
                s2.go(4);


                s3.setColor("#f70825");
                s3.go(8);


                s6.setColor("#f77108");
                s6.go(12);
            });
    }

    isOn(row: number): boolean {
        return row === MODE_ON;
    }

    getList(): RungContainer[] {
        return this.currentList;
    }


    ngOnInit() {
        this.initialize();
    }

    ngOnDestroy() {
    }
}





