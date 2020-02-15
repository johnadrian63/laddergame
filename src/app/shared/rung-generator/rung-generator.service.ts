import * as _ from "lodash";
import { Injectable, ElementRef } from "@angular/core";
import { interval } from "rxjs";
@Injectable()
export class RungGeneratorService {}
export const rungGenerator = (list: number[], customIndex: number = 0): number[] => {
    const totalList = list.length;
    const totalListByIndex = totalList - 1;
    let baseIndex;
    const NUMBER_OF_ITEMS_TO_BE_REMOVED = 1;
    const PADDING_FOR_CURRENT_INDEX = 2;
    const PADDING_FOR_NEXT_INDEX = 1;
    const totalRungList = _.chain(list)
    .filter((value) => {
        return value > 0;
    })
    .size()
    .value();

    if (totalRungList === 0) {
        baseIndex = customIndex > 0 ? customIndex : _.random(1, totalList);
        list.splice(baseIndex - 1, NUMBER_OF_ITEMS_TO_BE_REMOVED, 1);
    }

    const maxValueOnTheList = _.max(list);
    const currentIndex = _.findIndex(list, (value) => {
        return value === maxValueOnTheList;
    });

    let adjustedIndex = currentIndex + PADDING_FOR_CURRENT_INDEX;
    if (adjustedIndex > totalListByIndex) {
        adjustedIndex = 0;
    }

    let adjustedNextIndex = adjustedIndex + PADDING_FOR_NEXT_INDEX;
    if (adjustedNextIndex > totalListByIndex) {
        adjustedNextIndex = (adjustedNextIndex % 2) === 0 ? 0 : PADDING_FOR_NEXT_INDEX;
    }

    if (list[adjustedIndex] === 0 && list[adjustedNextIndex] === 0) {
        list.splice(adjustedIndex, NUMBER_OF_ITEMS_TO_BE_REMOVED, maxValueOnTheList + 1);
        return rungGenerator(list);
    }

    return convertToSwitchOnOffMode(list);
};

export const convertToSwitchOnOffMode = (list): number[] => {
    const MODE_OFF = 0;
    const MODE_ON = 1;
    return _.chain(list)
        .map((value) => {
            return value > MODE_OFF ? MODE_ON : MODE_OFF;
        })
        .value();
};

export const generateEmptyRungs = (num): number[] => {
    return _.chain(_.range(0, num))
        .fill(0)
        .value();
};

export const getTotalAllowableRandomNumbers = (num): number => {
    const numberToArray = _.range(0, num);
    return _.chain(numberToArray)
        .filter((value, index) => {
            return isEven(index);
        })
        .value()
        .length;
};

export const isEven = (num): boolean => {
    return num % 2 === 0;
};

export const isOdd = (num): boolean => {
    return !isEven(num);
};


export const drawLeft = () => {
    interval(1000).subscribe(() => {

    });
};




