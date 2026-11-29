import { assign } from "lodash-es";
import { Injectable } from "@angular/core";
import { Observable, of, forkJoin } from "rxjs";
import { flatMap, map } from "rxjs/operators";
import { Rung, RungLegData } from "../types/rung";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { StorageCache } from "../../core/cache/storage-cache";
import { Leg } from "../../shared/rung-generator/rung-util";

@Injectable({
    providedIn: "root",
})
export class ContentRungModelService {
    private rungCache = new StorageCache<Rung>("ContentRungModelService");
    private rungAccountCache = new StorageCache<Rung[]>(
        "ContentRungModelService"
    );
    private rungAccountListCountCache = new StorageCache<number>(
        "ContentRungModelService"
    );
    private rungLegRungMatchCache = new StorageCache<Leg[]>(
        "ContentRungModelService"
    );
    private rungByHashKeyCache = new StorageCache<Rung>(
        "ContentRungModelService"
    );
    constructor(private connectionFactoryService: ConnectionFactoryService) {}

    getById(
        rungId: number,
        refresh: boolean = false,
        expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content
    ): Observable<Rung> {
        let cacheKey = {
            rungId: rungId,
        };
        return this.rungByHashKeyCache.getCache(
            cacheKey,
            () => {
                return this.getRawById(rungId);
            },
            expiration,
            refresh
        );
    }

    getRawById(rungId: number): Observable<Rung> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`rung/${rungId}`)
            .get({});
    }

    getByHashKey(
        hashKey: string,
        refresh: boolean = false,
        expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content
    ): Observable<Rung> {
        let cacheKey = {
            hashKey: hashKey,
        };
        return this.rungByHashKeyCache.getCache(
            cacheKey,
            () => {
                return this.getRawByHashKey(hashKey);
            },
            expiration,
            refresh
        );
    }

    getRawByHashKey(hashKey: string): Observable<Rung> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`rung/hash/${hashKey}`)
            .get({});
    }

    getLegRungMatch(
        rungId: number,
        refresh: boolean = false,
        expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content
    ): Observable<Leg[]> {
        let cacheKey = {
            rungId: rungId,
        };
        return this.rungLegRungMatchCache.getCache(
            cacheKey,
            () => {
                return this.getRawLegRungMatch(rungId);
            },
            expiration,
            refresh
        );
    }

    getRawLegRungMatch(rungId: number): Observable<Leg[]> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`rung/${rungId}/leg`)
            .get({});
    }

    getRungAccountList(
        accountId: number,
        params?: GetRungAccountParams,
        refresh: boolean = false,
        expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content
    ): Observable<Rung[]> {
        let cacheKey = assign(
            {},
            {
                account: accountId,
                key: "rungAccountListCache",
            },
            params
        );

        return this.rungAccountCache.getCache(
            cacheKey,
            () => {
                return this.getRawRungAccountList(accountId, params);
            },
            expiration,
            refresh
        );
    }

    getRawRungAccountList(
        accountId: number,
        params?: GetRungAccountParams
    ): Observable<Rung[]> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`rung/account/${accountId}`)
            .get(params);
    }

    getRungAccountListCount(
        accountId: number,
        params?: GetRungAccountCountParams,
        refresh: boolean = false,
        expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content
    ): Observable<number> {
        let cacheKey = assign(
            {},
            {
                account: accountId,
                key: "rungAccountListCountCache",
            },
            params
        );

        return this.rungAccountListCountCache.getCache(
            cacheKey,
            () => {
                return this.getRawRungAccountListCount(accountId, params);
            },
            expiration,
            refresh
        );
    }

    getRawRungAccountListCount(
        accountId: number,
        params?: GetRungAccountCountParams
    ): Observable<number> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`rung/account/${accountId}/count`)
            .get(params);
    }

    getRungLegsDataById(rungId): Observable<RungLegData> {
        const rungObservable = this.getById(rungId);
        const legRungMatchObservable = this.getLegRungMatch(rungId);
        return forkJoin([rungObservable, legRungMatchObservable]).pipe(
            map((data) => {
                const rungLegData = new RungLegData();
                const [rung, legs] = data;
                rungLegData.rung = rung;
                rungLegData.legs = legs;
                return rungLegData;
            })
        );
    }

    getRungLegsDataByHashKey(hashKey: string): Observable<RungLegData> {
        const rungLegData = new RungLegData();
        return this.getByHashKey(hashKey).pipe(
            flatMap((rung: Rung) => {
                rungLegData.rung = rung;
                return this.getLegRungMatch(rung.rungId);
            }),
            map((legs: Leg[]) => {
                rungLegData.legs = legs;
                return rungLegData;
            })
        );
    }

    deleteCache(): void {
        this.rungCache.destroy();
        this.rungAccountCache.destroy();
        this.rungAccountListCountCache.destroy();
        this.rungLegRungMatchCache.destroy();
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
    legs: Leg[];
}

export class GetRungAccountParams {
    page?: number;
    pageSize?: number;
    search?: string;
}

export class GetRungAccountCountParams {
    search?: string;
}
