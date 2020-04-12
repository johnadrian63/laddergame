import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { IdentityAccount } from "../types/identity-account";
import { Rung, LegRungMatch } from "../types/rung";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { StorageCache } from "../../core/cache/storage-cache";
// import { CacheCollection } from "../../core/cache/cache-collection";

@Injectable({
    providedIn: "root"
})
export class ContentRungModelService {
    private rungCache = new StorageCache<Rung[]>("ContentRungModelService");
    private rungByHashKeyCache = new StorageCache<Rung>("ContentRungModelService");
    constructor(private connectionFactoryService: ConnectionFactoryService) {
        // CacheCollection.set("DDDD", this.rungCache);
    }

    get(rungId: number): Observable<Rung> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`rung/${rungId}`)
            .get({});
    }

    getByHashKey(hashKey: string, 
        refresh: boolean = false, 
        expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content): Observable<Rung> {
        let cacheKey = {
            hashKey: hashKey
        };
        return this.rungByHashKeyCache.getCache(cacheKey, () => {
            return this.getRawByHashKey(hashKey);
        }, expiration, refresh);

    }

    getRawByHashKey(hashKey: string): Observable<Rung> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`rung/hash/${hashKey}`)
            .get({});
    }

    getRungAccountList(accountId: number, 
            refresh: boolean = false, 
            expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content): Observable<Rung[]> {

        let cacheKey = {
            account: accountId
        };
        return this.rungCache.getCache(cacheKey, () => {
            return this.getRawRungAccountList(accountId);
        }, expiration, refresh);
    }

    getRawRungAccountList(accountId: number): Observable<Rung[]> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`rung/account/${accountId}`)
            .get({});
    }

    deleteCache(): void {
        this.rungCache.destroy();
        this.rungByHashKeyCache.destroy();
    }
}

export class PostRungParams {
    accountId: number;
    description?: string;
    rungNodes: any[];
}

export class PostRungLegParams {
    rungId: number;
    legs: LegRungMatch[];
}


