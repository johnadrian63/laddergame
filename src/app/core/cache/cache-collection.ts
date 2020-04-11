// import * as _ from "lodash";
// import { Dictionary } from "lodash";
// import { Observable, of } from "rxjs";
// import { StorageCache } from "./storage-cache";
// import { MemoryCache } from "./memory-cache";
// import { map, share } from "rxjs/operators";

// export class CacheCollection {
//     static CACHES: any;
//     static set = (key: string, cache: StorageCache<any> | MemoryCache<any>) => {
//         if (_.has(CacheCollection, key)) {
//             return;
//         }
//         CacheCollection.CACHES[key] = cache;
//     }

//     static get = (key: string): StorageCache<any> | MemoryCache<any>  => {
//         if (_.has(CacheCollection, key)) {
//             return CacheCollection[key];
//         }
//         return undefined;
//     }

//     static getCollection = (): StorageCache<any>[] | MemoryCache<any>[] => {
//         return CacheCollection.CACHES;
//     }

//     static destroy = (): void => {
//         if (!CacheCollection.CACHES) {
//             return;
//         }
//         _.map(CacheCollection.getCollection(), (cache) => {
//             return cache.destroy();
//         });
//     }
// }