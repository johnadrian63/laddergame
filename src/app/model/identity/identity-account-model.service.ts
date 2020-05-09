import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { StorageCache } from "../../core/cache/storage-cache";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { Account, AccountLogin } from "../../model/types/account";

@Injectable({
    providedIn: "root"
})
export class IdentityAccountModelService {
    private cache = new StorageCache<Account[]>("IdentityAccountModelService");
    constructor(private connectionFactoryService: ConnectionFactoryService) {
    }
    
    postAccount(requestData?: PostAccount): Observable<Account> {
        return this.connectionFactoryService
            .service("identity")
            .setPath("account")
            .post(undefined, requestData);
    }

    putAccount(requestData?: PutAccount): Observable<Account> {
        return this.connectionFactoryService
            .service("identity")
            .setPath("account")
            .post(undefined, requestData);
    }

    postAccountLogin(requestData?: PostAccountLogin): Observable<AccountLogin> {
        return this.connectionFactoryService
            .service("identity")
            .setPath("account/login")
            .post(undefined, requestData);
    }

    getAccount(): Observable<Account> {
        return this.connectionFactoryService
            .service("identity")
            .setPath("account")
            .get({});
    }

    logout(): Observable<void> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`account/logout`)
            .post({});
    }
}


export class PostAccount extends Account {

}

export class PutAccount extends Account {

}

export class PostAccountLogin extends PostAccount {

}

