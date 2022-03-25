import { isUndefined } from "lodash-es";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, of, from, throwError } from "rxjs";
import { map, finalize, catchError } from "rxjs/operators";
import { Account } from "../../../model/types/account";
import { IdentityService } from "../../../model/site/identity.service";
import {
    IdentityAccountModelService,
    PutAccount,
} from "../../../model/identity/identity-account-model.service";
import { HttpErrorResponseState } from "../../../core/handler/http-error-response-state";

@Injectable()
export class AccountDetailViewService {
    private edit: boolean = false;
    private loading: boolean = false;
    private error: HttpErrorResponseState;

    constructor(
        private identityService: IdentityService,
        private identityAccountModelService: IdentityAccountModelService
    ) {}

    initialize(): Observable<Account> {
        this.setLoading(true);
        return this.identityService.initialize().pipe(
            finalize(() => {
                this.setLoading(false);
            })
        );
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
        this.error = undefined;
        return this.identityAccountModelService
            .putAccount(this.identityService.getAccountId(), params)
            .pipe(
                catchError((error) => {
                    this.setError(error);
                    return throwError(error);
                }),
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

    setError(error: HttpErrorResponse): void {
        this.error = new HttpErrorResponseState(error);
    }

    getError(): HttpErrorResponseState {
        return this.error;
    }

    hasError(): boolean {
        return !isUndefined(this.error);
    }

    reset(): void {
        this.error = undefined;
        this.setEdit(false);
        this.setLoading(false);
    }
}
