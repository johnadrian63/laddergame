import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { RungCell, MODE_ON, MODE_OFF } from "./rung-util";

@Injectable()
export class RungGeneratorStateService {
    private currentColumnIndex = 0;
    private currentRowIndex = 0;
    private rungs: RungCell[][] = [];

    static readonly DIRECTION_LEFT = "left";
    static readonly DIRECTION_LEFT_DOWN = "leftDown";
    static readonly DIRECTION_RIGHT = "right";
    static readonly DIRECTION_RIGHT_DOWN = "rightDown";
    constructor() {
    }

    initialize(rungs: RungCell[][]): void {
        this.rungs = rungs;
        this.determineAction();
    }

    getRungs(): RungCell[][] {
        return this.rungs;
    }

    getTotalColumns(): number {
        return _.size(this.getRungs());
    }

    getTotalRows(): number {
        const firstColumns = _.head(this.getRungs());
        return _.size(firstColumns);
    }

    determineAction(): void {
        const currentCell = this.getCurrentCell();
        currentCell.leftBottom = 100;

        this.setAction(0, 0, RungGeneratorStateService.DIRECTION_LEFT_DOWN);

    }

    setAction(columIndex: number, rowIndex: number, direction: string = RungGeneratorStateService.DIRECTION_LEFT_DOWN): void {
        this.currentColumnIndex = columIndex;
        this.currentRowIndex = rowIndex;

        const currentCell = this.getCurrentCell();
        const leftCell = this.getLeftCell();
        const rightCell = this.getRightCell();
        console.log("currentCell", currentCell);
        console.log("leftCell", leftCell);
        console.log("rightCell", rightCell);
        console.log("direction", direction);

        if (direction === RungGeneratorStateService.DIRECTION_LEFT_DOWN) {
            this.goLeftDown();
            if (this.hasLeftCell() && leftCell.mode === MODE_ON) {
                this.setAction(this.currentColumnIndex - 1, 0, RungGeneratorStateService.DIRECTION_LEFT);
            }

            if (this.hasLeftCell() && currentCell.mode === MODE_ON) {
                this.setAction(this.currentColumnIndex, 0, RungGeneratorStateService.DIRECTION_RIGHT);
            }

            if (this.hasLeftCell() && currentCell.mode === MODE_OFF) {
                this.setAction(this.currentColumnIndex, this.currentRowIndex + 1, RungGeneratorStateService.DIRECTION_LEFT_DOWN);
            }

            if (!this.hasLeftCell() && currentCell.mode === MODE_OFF) {
                this.setAction(this.currentColumnIndex, this.currentRowIndex + 1, RungGeneratorStateService.DIRECTION_LEFT_DOWN);
            }

            if (!this.hasLeftCell() && currentCell.mode == MODE_ON) {
                this.setAction(this.currentColumnIndex, this.currentRowIndex, RungGeneratorStateService.DIRECTION_RIGHT);
            }


        }

        if (direction === RungGeneratorStateService.DIRECTION_RIGHT) {
            this.goRight();

            this.setAction(this.currentColumnIndex, this.currentRowIndex + 1, RungGeneratorStateService.DIRECTION_LEFT_DOWN);
        }

        if (direction === RungGeneratorStateService.DIRECTION_LEFT) {
            this.goLeft();
        }

    }

    goLeftDown(): void {
        let currentCell = this.getCurrentCell(); // C0/R0
        currentCell.leftBottom = 100;
    }

    getCurrentColumns(): RungCell[] {
        return this.getRungs()[this.getCurrentColumnIndex()];
    }




    getCurrentCell(): RungCell {
        return this.getRungs()[this.getCurrentColumnIndex()][this.getCurrentRowIndex()];
    }

    getLeftCell(): RungCell {
        const currentColumns = this.getRungs()[this.getCurrentColumnIndex() - 1];
        return !_.isUndefined(currentColumns) ? currentColumns[this.getCurrentRowIndex()] : undefined;
    }

    getRightCell(): RungCell {
        const currentColumns = this.getRungs()[this.getCurrentColumnIndex() + 1];
        return !_.isUndefined(currentColumns) ? currentColumns[this.getCurrentRowIndex()] : undefined;
    }

    hasLeftCell(): boolean {
        return !_.isUndefined(this.getLeftCell());
    }

    hasRightCell(): boolean {
        return !_.isUndefined(this.getRightCell());
    }

    getCurrentRowIndex(): number {
        return this.currentRowIndex;
    }

    getCurrentColumnIndex(): number {
        return this.currentColumnIndex;
    }

    goLeft(): void {
        let currentCell = this.getCurrentCell();
        currentCell.right = 100;
    }

    goRightDown(): void {
        this.currentRowIndex += 1;
    }

    incrementRowIndex(): void {
        this.currentRowIndex += 1;
        if (this.currentRowIndex >= this.getTotalRows()) {
            this.currentRowIndex = this.getTotalRows() - 1;
        }
    }

    decrementRowIndex(): void {
        this.currentRowIndex -= 1;
    }

    incrementColumnIndex(): void {
        this.currentColumnIndex += 1;
        if (this.currentColumnIndex >= this.getTotalColumns()) {
            this.currentColumnIndex = this.getTotalColumns() - 1;
        }
    }

    decrementColumnIndex(): void {
        this.currentColumnIndex -= 1;
    }

    goRight(): void {
        let currentCell = this.getCurrentCell();
        currentCell.left = 100;
    }

    reset(): void {
        this.currentRowIndex = 0;
        this.currentColumnIndex = 0;
    }
}






