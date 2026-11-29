import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { Ideogram } from "../types/ideogram";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { StorageCache } from "../../core/cache/storage-cache";

@Injectable({
    providedIn: "root"
})
export class ContentPurchaseAccessCodeModelService {
    constructor(private connectionFactoryService: ConnectionFactoryService) {
    }

    purchaseAccessCode(params: PostPurchaseAccessCode): Observable<any> {
        return this.connectionFactoryService
            .service("content")
            .setPath("purchase/accesscode")
            .post(undefined, params);
    }
}

export class PostPurchaseAccessCode {
    accountId?: number;
    accessCode?: string;
}

