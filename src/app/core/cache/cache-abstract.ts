import * as _ from "lodash";
import { List } from "lodash";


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
        const sortedKeys = _.sortBy(keys);

        return _.fromPairs(_.map(sortedKeys, key => [key, object[key]]));
    }

    protected generateHash(params: object): string {
        return _.reduce(this.sortByKeys(params) as List<any>, (acc, value, key) => {
            if (_.isUndefined(value)) {
                return acc;
            }

            return acc + "_" + key + "_" + value.toString();
        }, "APP_");
    }
}