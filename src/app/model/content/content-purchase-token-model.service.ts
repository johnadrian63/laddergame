import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { map } from "rxjs/operators";
import { Token } from "../types/token";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { StorageCache } from "../../core/cache/storage-cache";

@Injectable({
    providedIn: "root"
})
export class ContentPurchaseTokenModelService {
    private tokenListCache = new StorageCache<Token[]>("ContentPurchaseTokenModelService");
    constructor(private connectionFactoryService: ConnectionFactoryService) {
    }

    getTokenList(accountId: number, 
        refresh: boolean = false, 
        expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content): Observable<Token[]> {
        let cacheKey = {
            accountId: accountId
        };
        return this.tokenListCache.getCache(cacheKey, () => {
            return this.getRawTokenList(accountId);
        }, expiration, refresh);
    }

    getRawTokenList(accountId: number): Observable<Token[]> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`purchase/token/list/${accountId}`)
            .get({});
    }
    
    deleteCache(): void {
        this.tokenListCache.destroy();
    }
}

export class PostPurchaseAccessCode {
    accountId?: number;
    accessCode?: string;
}

