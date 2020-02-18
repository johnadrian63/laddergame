import * as _ from "lodash";
import { interval } from "rxjs";

export const MODE_OFF = 0;
export const MODE_ON = 1;

export const generateRungV2 = (totalPlayer: number, totalRows: number): number[][] => {
    const MIN_RANGE = 0;
    const MAX_RANGE = 1;
    const rowRange = _.range(0, totalPlayer);
    const RUNG_THRESHOLD = 3;
    const FIRST_ROW = 0;
    const COUNTER_RESET_VALUE = 0;

    return _.reduce(rowRange, (acc: number[], rowKey: number) => {
        let offStateCounter = COUNTER_RESET_VALUE;
        let onStateCounter = COUNTER_RESET_VALUE;
        const columnRange = _.range(MIN_RANGE, totalRows);
        acc[rowKey] = _.map(columnRange, (colKey: number) => {
            const pickNumber = _.random(MIN_RANGE, MAX_RANGE);
            console.log("OFF", offStateCounter, "ON", onStateCounter);
            if (pickNumber === MODE_OFF) {
                offStateCounter += 1;
            }

            if (pickNumber === MODE_ON) {
                onStateCounter += 1;
            }

            if (onStateCounter === RUNG_THRESHOLD) {
                onStateCounter = COUNTER_RESET_VALUE;
                return MODE_OFF;
            }

            // if (rowKey === FIRST_ROW && onStateCounter === RUNG_THRESHOLD) {
            //     onStateCounter = COUNTER_RESET_VALUE;
            //     return MODE_OFF;
            // }

            if (rowKey === FIRST_ROW) {
                return pickNumber;
            }

            if (acc[rowKey - 1][colKey] === MODE_ON) {
                return MODE_OFF;
            }

            if (offStateCounter === RUNG_THRESHOLD) {
                offStateCounter = COUNTER_RESET_VALUE;
                return MODE_ON;
            }

            return pickNumber;
        });
        return acc;
    }, []);

};





