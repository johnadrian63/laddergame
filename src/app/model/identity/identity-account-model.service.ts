import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { StorageCache } from "../../core/cache/storage-cache";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { Account, AccountLogin } from "../../model/types/account";

@Injectable({
    providedIn: "root"
})
export class IdentityAccountModelService {
    private accountListCache = new StorageCache<Account[]>("IdentityAccountModelService");
    constructor(private connectionFactoryService: ConnectionFactoryService) {
    }
    
    postAccount(requestData?: PostAccount): Observable<Account> {
        return this.connectionFactoryService
            .service("identity")
            .setPath("account")
            .post(undefined, requestData);
    }

    putAccount(accountId: number, requestData?: PutAccount): Observable<Account> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`account/${accountId}`)
            .put(undefined, requestData);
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
            .setPath("account/me")
            .get({});
    }

    getAccountList(params: GetAccountList, 
        refresh: boolean = false, 
        expiration: number = ConnectionFactoryService.CACHE_LIFETIME.content): Observable<Account[]> {
        let cacheKey = {
            key: "accountListCache"
        };
        return this.accountListCache.getCache(cacheKey, () => {
            return this.getRawAccountList(params);
        }, expiration, refresh);
    }

    getRawAccountList(params: GetAccountList): Observable<Account[]> {
        return this.connectionFactoryService
            .service("identity")
            .setPath("account")
            .get(params);
    }


    putChangePassword(accountId: number, requestData: PutChangePassword): Observable<any> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`account/changePassword/${accountId}`)
            .put(undefined, requestData);
    }

    logout(): Observable<void> {
        return this.connectionFactoryService
            .service("identity")
            .setPath(`account/logout`)
            .post({});
    }
}

export class GetAccountList {
    page?: number;
    pageSize?: number;
}


export class PostAccount extends Account {

}

export class PutAccount extends Account {

}

export class PostAccountLogin extends PostAccount {

}

export class PutChangePassword {
    oldPassword?: string;
    newPassword?: string;
}













