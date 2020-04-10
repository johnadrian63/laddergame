import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { finalize, map } from "rxjs/operators";
import { CookieService } from "ngx-cookie-service";
import { IdentityAccount } from "../types/identity-account";
import { ConnectionFactoryService } from "../../core/connection/connection-factory.service";
import { IdentityAccountModelService } from "../identity/identity-account-model.service";

@Injectable()
export class IdentityService {
    private identityAccount: IdentityAccount;
    private initialized: boolean = false;
    constructor(private ConnectionFactoryService: ConnectionFactoryService,
                private identityAccountModelService: IdentityAccountModelService,
                private cookieService: CookieService) {
    }

    initialize(): void {
        this.setInitialize(false);
        this.identityAccountModelService
            .getAccount()
            .pipe(finalize(() => {
                this.setInitialize(true);                
            }))
            .subscribe((identityAccount: IdentityAccount) => {
                this.identityAccount = identityAccount;
                console.log("Identity: ", this.getIdentity());
            });
    }

    getIdentity(): IdentityAccount {
        return this.identityAccount;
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
                this.cookieService.delete("accessToken");
                return response;
            }));
    }
}
