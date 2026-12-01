import { size, get, head, find, isUndefined } from "lodash-es";
import { RungCell, MODE_ON, RungContainer } from "./rung-util";
import { RungDirection } from "./rung-direction";
import { Observable, interval, of } from "rxjs";
import { takeUntil, flatMap } from "rxjs/operators";
import { SubscriptionAbstract } from "../../core/subscription-abstract";
import { isFunction } from "util";

export class RungState extends SubscriptionAbstract {
    static readonly MOVE_INTERVAL = 50;
    static readonly MAX_WIDTH_HEIGHT = 100;
    static readonly COUNTER_OFFSET = 50;

    private rungs: RungContainer[] = [];
    private totalColumns: number;
    private totalRows: number;
    private indexList: RungDirection[] = [];
    private startingIndex = 0;
    private currentColumnIndex = 0;
    private currentRowIndex = 0;
    private static columnNumber = 0;
    private color!: string;
    private completeFunc!: Function;

    constructor(rungs: RungContainer[]) {
        super();
        this.rungs = rungs;
        this.totalColumns = size(rungs);
        this.totalRows = size(get(head(rungs), "list"));
    }

    getRungs(): RungContainer[] | undefined {
        return this.rungs;
    }

    getTotalColumns(): number | undefined {
        return this.totalColumns;
    }

    getTotalRows(): number | undefined {
        return this.totalRows;
    }

    go(index: number): void {
        const COUNTER_SEPARATOR = 100;
        this.currentColumnIndex = index;
        RungState.columnNumber = COUNTER_SEPARATOR * (index + 1);
        this.currentRowIndex = 0;
        this.determineDirection();
    }

    setColor(color: string): void {
        this.color = color;
        console.log("color: ", color);
    }

    getColor(): string | undefined {
        return this.color;
    }

    getStartingIndex(): number | undefined {
        return this.startingIndex;
    }

    getRungDirectionInstance(): RungDirection | undefined {
        return find(this.indexList, (rungDirection: RungDirection) => {
            return this.getStartingIndex() === rungDirection.getRungIndex();
        });
    }

    moveLeft(): Observable<any> {
        let lengthCounter = 0;
        const currentCell = this.getCurrentCell();
        if (!currentCell) {
            return of(undefined);
        }
        this.setColumnNumber();
        currentCell.borderColorRight = this.getColor();
        currentCell.leftCounter = this.getColumnNumber();
        const currentObservable = Observable.create((observable: any) => {
            const timeInterval = interval(RungState.MOVE_INTERVAL)
                .pipe(takeUntil(this.getDestroyInterceptor()))
                .subscribe(() => {
                    if (lengthCounter <= RungState.MAX_WIDTH_HEIGHT) {
                        currentCell.right = lengthCounter;
                        lengthCounter += RungState.COUNTER_OFFSET;
                        return;
                    }
                    timeInterval.unsubscribe();
                    observable.next(true);
                    observable.complete();
                });
        });

        return currentObservable;
    }

    moveRight(): Observable<any> {
        let lengthCounter = 0;
        const currentCell = this.getCurrentCell();
        if (!currentCell) {
            return of(undefined);
        }
        this.setColumnNumber();
        currentCell.borderColorLeft = this.getColor();
        currentCell.rightCounter = this.getColumnNumber();
        const currentObservable = Observable.create((observable: any) => {
            const timeInterval = interval(RungState.MOVE_INTERVAL)
                .pipe(takeUntil(this.getDestroyInterceptor()))
                .subscribe(() => {
                    if (lengthCounter <= RungState.MAX_WIDTH_HEIGHT) {
                        currentCell.left = lengthCounter;
                        lengthCounter += RungState.COUNTER_OFFSET;
                        return;
                    }
                    timeInterval.unsubscribe();
                    observable.next(true);
                    observable.complete();
                });
        });
        return currentObservable;
    }

    moveLeftDown(): Observable<any> {
        let lengthCounter = 0;
        const currentCell = this.getCurrentCell();
        if (!currentCell) {
            return of(undefined);
        }
        currentCell.borderColorLeftBottom = this.getColor();
        const currentObservable = Observable.create((observable: any) => {
            const timeInterval = interval(20)
                .pipe(takeUntil(this.getDestroyInterceptor()))
                .subscribe(() => {
                    if (lengthCounter <= RungState.MAX_WIDTH_HEIGHT) {
                        currentCell.leftBottom = lengthCounter;
                        lengthCounter += RungState.COUNTER_OFFSET;
                        return;
                    }
                    timeInterval.unsubscribe();
                    observable.next(true);
                    observable.complete();
                });
        });
        return currentObservable;
    }

    moveRightDown(): Observable<any> {
        let lengthCounter = 0;
        const currentCell = this.getCurrentCell();
        if (!currentCell) {
            return of(undefined);
        }
        currentCell.borderColorRightBottom = this.getColor();
        const currentObservable = Observable.create((observable: any) => {
            const timeInterval = interval(20)
                .pipe(takeUntil(this.getDestroyInterceptor()))
                .subscribe(() => {
                    if (lengthCounter <= RungState.MAX_WIDTH_HEIGHT) {
                        currentCell.rightBottom = lengthCounter;
                        lengthCounter += RungState.COUNTER_OFFSET;
                        return;
                    }
                    timeInterval.unsubscribe();
                    observable.next(true);
                    observable.complete();
                });
        });
        return currentObservable;
    }

    private determineDirection(): void {
        if (this.currentRowIndex === this.getTotalRows()) {
            if (isFunction(this.completeFunc)) {
                this.completeFunc();
            }
            // console.log("END GAME: ");
            return;
        }
        if (!this.hasRightCell() && !this.isCurrentCellOn()) {
            this.decrementColumnIndex();
            if (this.isCurrentCellOn()) {
                this.moveRightDown()
                    .pipe(takeUntil(this.getDestroyInterceptor()))
                    .pipe(
                        flatMap(() => {
                            return this.moveLeft();
                        })
                    )
                    .subscribe(() => {
                        this.incrementRowIndex();
                        this.determineDirection();
                    });

                return;
            }

            this.moveRightDown()
                .pipe(takeUntil(this.getDestroyInterceptor()))
                .subscribe(() => {
                    this.incrementColumnIndex();
                    this.incrementRowIndex();
                    this.determineDirection();
                });
            return;
        }

        if (!this.hasLeftCell() && this.isCurrentCellOn()) {
            this.moveLeftDown()
                .pipe(
                    takeUntil(this.getDestroyInterceptor()),
                    flatMap(() => {
                        return this.moveRight();
                    })
                )
                .subscribe(() => {
                    this.incrementColumnIndex();
                    this.incrementRowIndex();
                    this.determineDirection();
                });
            return;
        }

        if (!this.isLeftCellOn() && !this.isCurrentCellOn()) {
            this.moveLeftDown()
                .pipe(takeUntil(this.getDestroyInterceptor()))
                .subscribe(() => {
                    this.incrementRowIndex();
                    this.determineDirection();
                });
            return;
        }

        if (!this.isLeftCellOn() && this.isCurrentCellOn()) {
            this.moveLeftDown()
                .pipe(
                    takeUntil(this.getDestroyInterceptor()),
                    flatMap(() => {
                        return this.moveRight();
                    })
                )
                .subscribe(() => {
                    this.incrementColumnIndex();
                    this.incrementRowIndex();
                    this.determineDirection();
                });
            return;
        }

        if (this.isLeftCellOn() && !this.isCurrentCellOn()) {
            this.decrementColumnIndex();
            this.moveRightDown()
                .pipe(
                    takeUntil(this.getDestroyInterceptor()),
                    flatMap(() => {
                        return this.moveLeft();
                    })
                )
                .subscribe(() => {
                    this.incrementRowIndex();
                    this.determineDirection();
                });
            return;
        }

        if (!this.hasRightCell()) {
            this.moveRightDown()
                .pipe(takeUntil(this.getDestroyInterceptor()))
                .subscribe(() => {
                    this.incrementRowIndex();
                    this.determineDirection();
                });
        }
    }

    getCurrentCell(): RungCell | undefined {
        const currentColumns = this.getCurrentColumnsByIndex(
            this.getCurrentColumnIndex()!
        );
        return !isUndefined(currentColumns)
            ? currentColumns![this.getCurrentRowIndex()!]
            : undefined;
    }

    getLeftCell(): RungCell | undefined {
        const currentColumns = this.getCurrentColumnsByIndex(
            this.getCurrentColumnIndex()! - 1
        );
        return !isUndefined(currentColumns)
            ? currentColumns![this.getCurrentRowIndex()!]
            : undefined;
    }

    getRightCell(): RungCell | undefined {
        const currentColumns = this.getCurrentColumnsByIndex(
            this.getCurrentColumnIndex()! + 1
        );
        return !isUndefined(currentColumns)
            ? currentColumns![this.getCurrentRowIndex()!]
            : undefined;
    }

    getCurrentColumnsByIndex(index: number): RungCell[] | undefined {
        const currentColumns = this.getRungs()![index];

        return !isUndefined(currentColumns)
            ? get(currentColumns, "list")
            : undefined;
    }

    hasCurrentCell(): boolean {
        return !isUndefined(this.getCurrentCell());
    }

    hasLeftCell(): boolean {
        return !isUndefined(this.getLeftCell());
    }

    hasRightCell(): boolean {
        return !isUndefined(this.getRightCell());
    }

    isCurrentCellOn(): boolean {
        return get(this.getCurrentCell(), "mode") === MODE_ON;
    }

    isLeftCellOn(): boolean {
        return (
            this.hasLeftCell() && get(this.getLeftCell(), "mode") === MODE_ON
        );
    }

    isRigtCellOn(): boolean {
        return (
            this.hasRightCell() && get(this.getRightCell(), "mode") === MODE_ON
        );
    }

    getCurrentRowIndex(): number | undefined {
        return this.currentRowIndex;
    }

    getCurrentColumnIndex(): number | undefined {
        return this.currentColumnIndex;
    }

    setColumnNumber(): void {
        RungState.columnNumber += 1;
    }

    getColumnNumber(): number | undefined {
        return RungState.columnNumber;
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

    onComplete(func: Function): void {
        this.completeFunc = func;
    }

    destroy(): void {
        this.destroySubscriptions();
    }
}
