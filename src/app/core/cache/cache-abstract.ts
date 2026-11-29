import {
    List,
    fromPairs,
    sortBy,
    sortByKeys,
    isUndefined,
    reduce,
    map,
} from "lodash-es";

export class CacheAbstract<T> {
    protected generateExpiration(expirationMs?: number) {
        if (!expirationMs) {
            return undefined;
        }
        return new Date().getTime() + expirationMs;
    }

    protected sortByKeys(object: object): object {
        if (!object) {
            return {};
        }
        const keys = Object.keys(object);
        const sortedKeys = sortBy(keys);

        return fromPairs(map(sortedKeys, (key) => [key, object[key]]));
    }

    protected generateHash(params: object): string {
        return reduce(
            this.sortByKeys(params) as List<any>,
            (acc, value, key) => {
                if (isUndefined(value)) {
                    return acc;
                }

                return acc + "_" + key + "_" + value.toString();
            },
            "APP_"
        );
    }
}
