import { get } from "lodash-es";

export const parseNumberFromObject = (
    params: object,
    key: string,
    defaultValue: number
): number => {
    return get(params, key, defaultValue);
};
