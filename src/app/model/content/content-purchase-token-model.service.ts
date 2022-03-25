import { assign } from "lodash-es";
import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { map } from "rxjs/operators";
import { Token } from "../types/token";
import {
    TokenListHistory,
    TokenListHistoryCount,
} from "../types/token-history";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { StorageCache } from "../../core/cache/storage-cache";

@Injectable({
    providedIn: "root",
})
export class ContentPurchaseTokenModelService {
    private tokenListCache = new StorageCache<Token[]>(
        "ContentPurchaseTokenModelService"
    );
    private tokenListHistory = new StorageCache<TokenListHistory[]>(
        "ContentPurchaseTokenModelService"
    );
    private tokenListHistoryCountCache =
        new StorageCache<TokenListHistoryCount>(
            "ContentPurchaseTokenModelService"
        );
    constructor(private connectionFactoryService: ConnectionFactoryService) {}

    getTokenList(
        params: GetTokenListParams,
        refresh: boolean = false,
        expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content
    ): Observable<Token[]> {
        return this.tokenListCache.getCache(
            params,
            () => {
                return this.getRawTokenList(params);
            },
            expiration,
            refresh
        );
    }

    getRawTokenList(params: GetTokenListParams): Observable<Token[]> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`purchase/token/list`)
            .get(params);
    }

    geTokenListHistoryCount(
        params: GetTokenListHistoryCountParams,
        refresh: boolean = false,
        expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content
    ): Observable<TokenListHistoryCount> {
        const cacheKey = assign(
            {},
            {
                key: "listHistoryCount",
            },
            params
        );
        return this.tokenListHistoryCountCache.getCache(
            cacheKey,
            () => {
                return this.getRawTokenListHistoryCount(params);
            },
            expiration,
            refresh
        );
    }

    getRawTokenListHistoryCount(
        params: GetTokenListHistoryCountParams
    ): Observable<TokenListHistoryCount> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`purchase/token/list/history/count`)
            .get(params);
    }

    getTokenListHistory(
        params: GetTokenListHistoryParams,
        refresh: boolean = false,
        expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content
    ): Observable<TokenListHistory[]> {
        const cacheKey = assign(
            {},
            {
                key: "listHistory",
            },
            params
        );
        return this.tokenListHistory.getCache(
            cacheKey,
            () => {
                return this.getRawTokenListHistory(params);
            },
            expiration,
            refresh
        );
    }

    getRawTokenListHistory(
        params: GetTokenListHistoryParams
    ): Observable<TokenListHistory[]> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`purchase/token/list/history`)
            .get(params);
    }

    deleteCache(): void {
        this.tokenListCache.destroy();
        this.tokenListHistory.destroy();
        this.tokenListHistoryCountCache.destroy();
    }
}

export class GetTokenListParams {
    accountId: number;
}

export class GetTokenListHistoryParams extends GetTokenListParams {}

export class GetTokenListHistoryCountParams extends GetTokenListParams {}
