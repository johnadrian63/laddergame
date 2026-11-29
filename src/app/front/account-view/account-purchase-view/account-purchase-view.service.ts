import { isUndefined } from "lodash-es";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, of, from, throwError } from "rxjs";
import { map, finalize, catchError } from "rxjs/operators";
import { Account } from "../../../model/types/account";
import { TokenListHistory } from "../../../model/types/token-history";
import { IdentityService } from "../../../model/site/identity.service";
import {
    IdentityAccountModelService,
    PutAccount,
} from "../../../model/identity/identity-account-model.service";
import { ContentPurchaseTokenModelService } from "../../../model/content/content-purchase-token-model.service";
import { HttpErrorResponseState } from "../../../core/handler/http-error-response-state";

@Injectable()
export class AccountPurchaseViewService {
    private initialized: boolean = false;
    private loading: boolean = false;
    private tokenListHistory: TokenListHistory[];
    private error: HttpErrorResponseState;
    constructor(
        private identityService: IdentityService,
        private contentPurchaseTokenModelService: ContentPurchaseTokenModelService
    ) {}

    initialize(): Observable<TokenListHistory[]> {
        this.setLoading(true);
        this.setInitialized(false);
        this.error = undefined;
        return this.contentPurchaseTokenModelService
            .getTokenListHistory({
                accountId: this.identityService.getAccountId(),
            })
            .pipe(
                catchError((error) => {
                    this.setError(error);
                    return throwError(error);
                }),
                finalize(() => {
                    this.setLoading(false);
                    this.setInitialized(true);
                }),
                map((tokenListHistory: TokenListHistory[]) => {
                    this.tokenListHistory = tokenListHistory;
                    return tokenListHistory;
                })
            );
    }

    getTokenListHistory(): TokenListHistory[] {
        return this.tokenListHistory;
    }

    hasTokenList(): boolean {
        return !isUndefined(this.getTokenListHistory());
    }

    setInitialized(initialized: boolean): void {
        this.initialized = initialized;
    }

    isInitialized(): boolean {
        return this.initialized;
    }

    setLoading(loading: boolean): void {
        this.loading = loading;
    }

    isLoading(): boolean {
        return this.loading;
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
        this.setInitialized(false);
        this.setLoading(false);
    }
}
