import * as _ from "lodash";

export const MODE_OFF = 0;
export const MODE_ON = 1;

export const generateRungs = (totalPlayer: number, totalRows: number): RungCell[][] => {
    const columnRange = _.range(0, totalPlayer);
    const RUNG_THRESHOLD = 3;
    const FIRST_ROW = 0;
    const COUNTER_RESET_VALUE = 0;

    return _.reduce(columnRange, (acc: number[], colKey: number) => {
        let offStateCounter = COUNTER_RESET_VALUE;
        let onStateCounter = COUNTER_RESET_VALUE;
        const rowRange = _.range(0, totalRows);
        acc[colKey] = _.map(rowRange, (rowKey: number) => {
            const rungCell = new RungCell();
            const mode = getRandomMode();
            rungCell.row = rowKey;
            rungCell.column = colKey;
            if (mode === MODE_OFF) {
                offStateCounter += 1;
            }

            if (mode === MODE_ON) {
                onStateCounter += 1;
            }

            if (onStateCounter === RUNG_THRESHOLD) {
                onStateCounter = COUNTER_RESET_VALUE;
                rungCell.mode = MODE_OFF;
                return rungCell;
            }

            if (colKey === FIRST_ROW) {
                rungCell.mode = mode;
                return rungCell;
            }

            if (acc[colKey - 1][rowKey].mode === MODE_ON) {
                rungCell.mode = MODE_OFF;
                return rungCell;
            }

            if (offStateCounter === RUNG_THRESHOLD) {
                offStateCounter = COUNTER_RESET_VALUE;
                rungCell.mode = MODE_ON;
                return rungCell;
            }
            rungCell.mode = mode;
            return rungCell;
        });
        return acc;
    }, []);
};

export const getRandomMode = (): number => {
    const MIN_RANGE = 0;
    const MAX_RANGE = 1;
    return _.random(MIN_RANGE, MAX_RANGE);
};


export class RungCell {
    mode?: number = 0;
    left?: number = 0;
    right?: number = 0;
    leftBottom?: number = 0;
    rightBottom?: number = 0;
    column?: number = 0;
    row?: number = 0;
}












