import { isUndefined } from "lodash";

declare var window: any;

export class GlobalCache {
    static NS = "EC_Globals";

    static getCache<T>(nameSpace: string): T | undefined {
        if (!window[GlobalCache.NS]) {
            return undefined;
        }

        return window[GlobalCache.NS][nameSpace] || undefined;
    }

    static setCache<T>(nameSpace: string,
                       value?: T): T | undefined {
        if (!window[GlobalCache.NS]) {
            window[GlobalCache.NS] = {};
        }

        if (!window[GlobalCache.NS][nameSpace] && !isUndefined(value)) {
            window[GlobalCache.NS][nameSpace] = value;
        }

        return window[GlobalCache.NS][nameSpace];
    }

    static removeCache<T>(nameSpace: string): void {
        if (!window[GlobalCache.NS]) {
            return;
        }

        if (!window[GlobalCache.NS][nameSpace]) {
           return;
        }

        window[GlobalCache.NS][nameSpace] = undefined;
    }

    static destroy(): void {
        if (!window[GlobalCache.NS]) {
            return;
        }

        window[GlobalCache.NS] = undefined;
    }
}