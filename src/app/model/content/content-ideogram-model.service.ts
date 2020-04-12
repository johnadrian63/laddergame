import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { Ideogram } from "../types/ideogram";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { StorageCache } from "../../core/cache/storage-cache";

@Injectable({
    providedIn: "root"
})
export class ContentIdeogramModelService {
    private ideogramCache = new StorageCache<Ideogram[]>("ContentIdeogramModelService");
    constructor(private connectionFactoryService: ConnectionFactoryService) {
    }

    getList(params: object = {}, 
            refresh: boolean = false, 
            expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content): Observable<Ideogram[]> {

        let cacheKey = {
            ideogram: "IdeogramKey"
        };
        return this.ideogramCache.getCache(cacheKey, () => {
            return this.getRawList(params);
        }, expiration, refresh);
    }

    getRawList(params: object = {}): Observable<Ideogram[]> {
        return this.connectionFactoryService
            .service("content")
            .setPath(`ideogram`)
            .get(params);
    }

    deleteCache(): void {
        this.ideogramCache.destroy();
    }
}
