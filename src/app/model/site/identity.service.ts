import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Subscription, Observable, of, throwError } from "rxjs";
import { finalize, map, flatMap, catchError } from "rxjs/operators";
import { CookieService } from "ngx-cookie-service";
import { Account } from "../types/account";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { IdentityAccountModelService } from "../identity/identity-account-model.service";
import { ContentRungModelService } from "../content/content-rung-model.service";
import { ContentTokenStateService } from "../content/content-token-state.service";
import { Emitter } from "../../core/emitter/emitter";
import { MemoryCache } from "../../core/cache/memory-cache";

@Injectable({
    providedIn: "root"
})
export class IdentityService {
    private cache = new MemoryCache<Account>();
    private account: Account;
    private logoutRedirect: string;
    private initialized: boolean = false;
    private cms: boolean = false;
    private emitter: Emitter = new Emitter(Emitter.TYPE_REPLAY);
    static readonly EVENT_IDENTITY_UPDATE = "eventIdentityUpdate";

    constructor(private ConnectionFactoryService: ConnectionFactoryService,
                private identityAccountModelService: IdentityAccountModelService,
                private contentTokenStateService: ContentTokenStateService,
                private contentRungModelService: ContentRungModelService,
                private cookieService: CookieService) {
    }

    initialize(): Observable<Account> {
        return this.getAccount()
            .pipe(
                finalize(() => {
                    this.publish(IdentityService.EVENT_IDENTITY_UPDATE, this.getIdentity());
                })
            );
    }

    getAccount(): Observable<Account> {
        return this.cache.getCache({key: "getAccount"}, () => {
            return this.getRawAccount();
        });
    }

    getRawAccount(): Observable<Account> {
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
                map((account: Account) => {
                    if (!account) {
                        return undefined;
                    }
                    this.setAccount(account);
                    return account;
                })
            );
    }

    setAccount(account: Account): void {
        this.account = account;
    }

    getIdentity(): Account {
        return this.account;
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
        return !_.isUndefined(this.account);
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

    setLogoutRedirect(logoutRedirect: string): void {
        this.logoutRedirect = logoutRedirect;
    }
    
    setCms(isCms: boolean): void {
        this.cms = isCms;
    }

    isCms(): boolean {
        return this.cms;
    }

    getLogoutRedirect(): string {
        return this.logoutRedirect;
    }

    logout(): Observable<any> {
        this.account = undefined;
        this.contentRungModelService.deleteCache();
        this.contentTokenStateService.reset();
        return this.identityAccountModelService
            .logout()
            .pipe(
                map((response) => {
                    return response;
                }),
                finalize(() => {
                    this.cookieService.delete("accessToken");
                })
            );
    }

    deleteCache(): void {
        this.cache.destroy();
    }

    getObservable(eventName: string): Observable<any> {
        return this.emitter.getObservable(eventName);
    }
    
    publish(eventName: string, data?: any): void {
        this.emitter.publish(eventName, data);
    }

    subscribe(eventName: string, successFn: (data?) => void, errorFn?: (e?) => void): Subscription {
        return this.emitter.subscribe(eventName, successFn, errorFn);
    }

    destroy(): void {
        this.emitter.destroy();
    }
}
