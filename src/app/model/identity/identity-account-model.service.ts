import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { IdentityAccount } from "../types/identity-account";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";

@Injectable()
export class IdentityAccountModelService {
    constructor(private ConnectionFactoryService: ConnectionFactoryService) {
    }

    getAccount(accountId: number): Observable<IdentityAccount> {
        return this.ConnectionFactoryService
            .service("identity")
            .setPath(`account/${accountId}`)
            .get({});
    }

    logout(): Observable<void> {
        return this.ConnectionFactoryService
            .service("identity")
            .setPath(`account/logout`)
            .post({});
    }
}
