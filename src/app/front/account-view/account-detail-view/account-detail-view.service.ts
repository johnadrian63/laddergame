import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, from } from "rxjs";
import { map, finalize } from "rxjs/operators";
import { Account } from "../../../model/types/account";
import { IdentityService } from "../../../model/site/identity.service";
import { IdentityAccountModelService, PutAccount } from "../../../model/identity/identity-account-model.service";

@Injectable()
export class AccountDetailViewService {
    private edit: boolean = false;
    private loading: boolean = false;

    constructor(private identityService: IdentityService,
                private identityAccountModelService: IdentityAccountModelService) {
    }

    initialize(): Observable<Account> {
        this.setLoading(true);
        return this.identityService.initialize()
        .pipe(
            finalize(() => {
                this.setLoading(false);
            })
        )
    }

    getIdentity(): Account {
        return this.identityService.getIdentity();
    }

    setEdit(edit: boolean): void {
        this.edit = edit;
    }

    isEdit(): boolean {
        return this.edit;
    }

    setLoading(loading: boolean): void {
        this.loading = loading;
    }
    
    isLoading(): boolean {
        return this.loading;
    }

    save(params: PutAccount): Observable<Account> {
        this.setLoading(true);
        return this.identityAccountModelService.putAccount(this.identityService.getAccountId(), params)
            .pipe(
                finalize(() => {
                    this.setLoading(false);
                }),
                map((account: Account) => {
                    this.identityService.setAccount(account);
                    this.setEdit(false);
                    return account;
                })
            );
    }

    reset(): void {
        this.setEdit(false);
        this.setLoading(false);
    }
}

















