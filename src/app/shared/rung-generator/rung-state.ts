import * as _ from "lodash";
import { RungCell, MODE_ON, MODE_OFF, RungContainer } from "./rung-util";
import { RungDirection } from "./rung-direction";

export class RungState {
    private rungs: RungContainer[] = [];
    private totalColumns: number;
    private totalRows: number;
    private indexList: RungDirection[] = [];
    private startingIndex = 0;
    private currentColumnIndex = 0;
    private currentRowIndex = 0;
    private color: string;

    constructor(rungs: RungContainer[]) {
        this.rungs = rungs;
        this.totalColumns = _.size(rungs);
        this.totalRows = _.size(_.get(_.head(rungs), "list"));
    }

    getRungs(): RungContainer[] {
        return this.rungs;
    }

    getTotalColumns(): number {
        return this.totalColumns;
    }

    getTotalRows(): number {
        return this.totalRows;
    }

    go(index: number): void {
        this.currentColumnIndex = index;
        this.currentRowIndex = 0;
        this.determineDirection();
    }

    setColor(color: string): void {
        this.color = color;
    }

    getColor(): string {
        return this.color;
    }

    getStartingIndex(): number {
        return this.startingIndex;
    }

    getRungDirectionInstance(): RungDirection {
        return _.find(this.indexList, (rungDirection: RungDirection) => {
            return this.getStartingIndex() === rungDirection.getRungIndex();
        });
    }

     moveLeft(): void {
        const currentCell = this.getCurrentCell();
        if (!currentCell) {
            return;
        }
        currentCell.right = 100;
        currentCell.borderColorRight = this.getColor();
    }

    moveRight(): void {
        const currentCell = this.getCurrentCell();
        if (!currentCell) {
            return;
        }
        currentCell.left = 100;
        currentCell.borderColorLeft = this.getColor();
    }

    moveLeftDown(): void {
        const currentCell = this.getCurrentCell(); // C0/R0
        if (!currentCell) {
            return;
        }
        currentCell.leftBottom = 100;
        currentCell.borderColorLeftBottom = this.getColor();
    }

    moveRightDown(): void {
        const currentCell = this.getCurrentCell(); // C0/R0
        if (!currentCell) {
            return;
        }
        currentCell.rightBottom = 100;
        currentCell.borderColorRightBottom = this.getColor();
    }

    private hasBorderLeftColor(): boolean {
        const currentCell = this.getCurrentCell();
        return !_.isUndefined(currentCell.borderColorLeft);
    }

    private hasBorderRightColor(): boolean {
        const currentCell = this.getCurrentCell();
        return !_.isUndefined(currentCell.borderColorRight);
    }

    private determineDirection(): void {
        if (this.currentRowIndex === this.getTotalRows()) {
            console.log("END GAME: ");
            return;
        }
        if (!this.hasRightCell() && !this.isCurrentCellOn()) {
            this.decrementColumnIndex();
            if (this.isCurrentCellOn()) {
                this.moveRightDown();
                this.moveLeft();
                this.incrementRowIndex();
                this.determineDirection();
                return;
            }

            this.moveRightDown();
            this.incrementColumnIndex();
            this.incrementRowIndex();
            this.determineDirection();
            return;
        }

        if (!this.hasLeftCell() && this.isCurrentCellOn()) {
            this.moveLeftDown();
            this.moveRight();
            this.incrementColumnIndex();
            this.incrementRowIndex();
            this.determineDirection();
            return;
        }

        if (!this.isLeftCellOn() && !this.isCurrentCellOn()) {
            this.moveLeftDown();
            this.incrementRowIndex();
            this.determineDirection();
            return;
        }

        if (!this.isLeftCellOn() && this.isCurrentCellOn()) {
            this.moveLeftDown();
            this.moveRight();
            this.incrementColumnIndex();
            this.incrementRowIndex();
            this.determineDirection();
            return;
        }

        if (this.isLeftCellOn() && !this.isCurrentCellOn()) {
            this.decrementColumnIndex();
            this.moveRightDown();
            this.moveLeft();
            this.incrementRowIndex();
            this.determineDirection();
            return;
        }

        if (!this.hasRightCell()) {
            this.moveRightDown();
            this.incrementRowIndex();
            this.determineDirection();
        }
    }

    getCurrentCell(): RungCell {
        const currentColumns = this.getCurrentColumnsByIndex(this.getCurrentColumnIndex());
        return !_.isUndefined(currentColumns) ? currentColumns[this.getCurrentRowIndex()] : undefined;
    }

    getLeftCell(): RungCell {
        const currentColumns = this.getCurrentColumnsByIndex(this.getCurrentColumnIndex() - 1);
        return !_.isUndefined(currentColumns) ? currentColumns[this.getCurrentRowIndex()] : undefined;
    }

    getRightCell(): RungCell {
        const currentColumns = this.getCurrentColumnsByIndex(this.getCurrentColumnIndex() + 1);
        return !_.isUndefined(currentColumns) ? currentColumns[this.getCurrentRowIndex()] : undefined;
    }

    getCurrentColumnsByIndex(index: number): RungCell[] {
        const currentColumns = this.getRungs()[index];
        return !_.isUndefined(currentColumns) ? _.get(currentColumns, "list") : undefined;
    }

    hasCurrentCell(): boolean {
        return !_.isUndefined(this.getCurrentCell());
    }

    hasLeftCell(): boolean {
        return !_.isUndefined(this.getLeftCell());
    }

    hasRightCell(): boolean {
        return !_.isUndefined(this.getRightCell());
    }

    isCurrentCellOn(): boolean {
        return _.get(this.getCurrentCell(), "mode") === MODE_ON;
    }

    isLeftCellOn(): boolean {
        return this.hasLeftCell() && _.get(this.getLeftCell(), "mode") === MODE_ON;
    }

    isRigtCellOn(): boolean {
        return this.hasRightCell() && _.get(this.getRightCell(), "mode") === MODE_ON;
    }

    getCurrentRowIndex(): number {
        return this.currentRowIndex;
    }

    getCurrentColumnIndex(): number {
        return this.currentColumnIndex;
    }

    incrementRowIndex(): void {
        this.currentRowIndex += 1;
    }

    decrementRowIndex(): void {
        this.currentRowIndex -= 1;
    }

    incrementColumnIndex(): void {
        this.currentColumnIndex += 1;
    }

    decrementColumnIndex(): void {
        this.currentColumnIndex -= 1;
    }

    reset(): void {
    }
}






