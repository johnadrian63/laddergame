import * as _ from "lodash";
import { Component, Input, OnInit } from "@angular/core";
import {
    generateRungV2
} from "./rung-util";
import { Player } from "../../model/types/player";
@Component({
    selector: "app-rung-generator",
    templateUrl: "./rung-generator.component.html",
    styleUrls: [
        "./rung-generator.component.scss"
    ]
})
export class RungGeneratorComponent implements OnInit {
    @Input() players: Player[] = [];
    private currentList: number[][];
    constructor() {

    }

    private initialize(): void {
        const TOTAL_PLAYERS = 5;
        const TOTAL_ROWS = 20;
        this.currentList = generateRungV2(TOTAL_PLAYERS, TOTAL_ROWS);
        console.log("DDD", this.currentList);
    }

    isOn(row: number): boolean {
        return row === 1;
    }

    getList(): number[][]{
        return this.currentList;
    }


    ngOnInit() {
        this.initialize();
    }
}





