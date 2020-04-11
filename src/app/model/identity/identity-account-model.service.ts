import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { IdentityAccount } from "../types/identity-account";
import { StorageCache } from "../../core/cache/storage-cache";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";

@Injectable({
    providedIn: "root"
})
export class IdentityAccountModelService {
    private cache = new StorageCache<IdentityAccount[]>("IdentityAccountModelService");
    constructor(private ConnectionFactoryService: ConnectionFactoryService) {
    }

    getAccount(): Observable<IdentityAccount> {
        return this.ConnectionFactoryService
            .service("identity")
            .setPath("account")
            .get({});
    }

    logout(): Observable<void> {
        return this.ConnectionFactoryService
            .service("identity")
            .setPath(`account/logout`)
            .post({});
    }
}
