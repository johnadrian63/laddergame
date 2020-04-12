import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, throwError } from "rxjs";
import { finalize, map, flatMap, catchError } from "rxjs/operators";
import { CookieService } from "ngx-cookie-service";
import { IdentityAccount } from "../types/identity-account";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { IdentityAccountModelService } from "../identity/identity-account-model.service";
import { ContentRungModelService } from "../content/content-rung-model.service";
import { MemoryCache } from "../../core/cache/memory-cache";
// import { CacheCollection } from "../../core/cache/cache-collection";

@Injectable({
    providedIn: "root"
})
export class IdentityService {
    private cache = new MemoryCache<IdentityAccount>();
    private identityAccount: IdentityAccount;
    private initialized: boolean = false;
    constructor(private ConnectionFactoryService: ConnectionFactoryService,
                private identityAccountModelService: IdentityAccountModelService,
                private contentRungModelService: ContentRungModelService,
                private cookieService: CookieService) {
    }

    initialize(): void {
        this.getAccount()
            .subscribe(() => {
                console.log("Identity: ", this.getIdentity());
            });
    }

    getAccount(): Observable<IdentityAccount> {
        return this.cache.getCache({tet: 123}, () => {
            return this.getRawAccount();
        });
    }

    getRawAccount(): Observable<IdentityAccount> {
        this.setInitialize(false);
        return this.identityAccountModelService
            .getAccount()
            .pipe(
                finalize(() => {
                    console.log("Identity checked done.");
                    this.setInitialize(true);                
                }),
                catchError((error) => {
                    this.cookieService.delete(ConnectionFactoryService.ACCESS_TOKEN_KEY);
                    return of(this.hasIdentity());
                }),
                map((identityAccount: IdentityAccount) => {
                    if (!identityAccount) {
                        return undefined;
                    }
                    this.identityAccount = identityAccount;
                    return identityAccount;
                })
            );
    }

    getIdentity(): IdentityAccount {
        return this.identityAccount;
    }

    getAccountId(): number {
        return _.get(this.getIdentity(), "accountId");
    }

    getFirstName(): string {
        return _.get(this.getIdentity(), "firstName");
    }

    getLastName(): string {
        return _.get(this.getIdentity(), "lastName");
    }

    hasIdentity(): boolean {
        return !_.isUndefined(this.identityAccount);
    }

    isAnonymous(): boolean {
        return !this.hasIdentity();
    }

    setInitialize(initialized: boolean): void {
        this.initialized = initialized;
    }

    isInitialized(): boolean {
        return this.initialized;
    }

    logout(): Observable<any> {
        return this.identityAccountModelService
            .logout()
            .pipe(map((response) => {
                this.identityAccount = undefined;
                this.contentRungModelService.deleteCache();
                this.cookieService.delete("accessToken");
                return response;
            }));
    }

    deleteCache(): void {
        this.cache.destroy();
    }
}
