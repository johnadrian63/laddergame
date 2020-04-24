import * as _ from "lodash";

export const parseNumberFromObject = (params: object, key: string, defaultValue: number): number => {
    return _.get(params, key, defaultValue)
};

