import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { IdentityAccount } from "../types/identity-account";
import { Rung, LegRungMatch } from "../types/rung";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { StorageCache } from "../../core/cache/storage-cache";

@Injectable()
export class ContentRungModelService {
    private cache = new StorageCache<Rung[]>("ContentRungModelService");
    constructor(private connectionFactoryService: ConnectionFactoryService) {
    }

    get(rungId: number): Observable<Rung> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`rung/${rungId}`)
            .get({});
    }

    getList(accountId: number, 
            refresh: boolean = false, 
            expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content): Observable<Rung[]> {

        let cacheKey = {
            account: accountId
        };
        return this.cache.getCache(cacheKey, () => {
            return this.getRawList(accountId);
        }, expiration, refresh);
    }

    getRawList(accountId: number): Observable<Rung[]> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`rung/account/${accountId}`)
            .get({});
    }

    deleteCache(): void {
        this.cache.destroy();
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


