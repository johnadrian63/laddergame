import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { NOT_FOUND } from "http-status-codes";
import { Observable, of, from, throwError } from "rxjs";
import { map, flatMap, finalize, catchError } from "rxjs/operators";
import { ContentTokenStateService } from "../../model/content/content-token-state.service";
import { Token } from "../../model/types/token";
import { HttpErrorResponseState } from "../../core/handler/http-error-response-state";

@Injectable()
export class TokenListViewerService {
    private initialized: boolean = false;
    private tokens: Token[];
    private error: HttpErrorResponseState;
    constructor(private contentTokenStateService: ContentTokenStateService) {
    }

    initialize(accountId: number): Observable<Token[]> {
        this.setInitalize(false);
        this.setError(undefined);
        const params = {
            accountId: accountId
        };
        return this.contentTokenStateService.initializeTokenList(params)
            .pipe(
                finalize(() => {
                    this.setInitalize(true);
                }),
                catchError((error) => {
                    this.setError(error);
                    return throwError(error);
                }),
                map((tokens) => {
                    this.tokens = tokens;
                    return tokens;
                })
            );
    }

    setError(error: HttpErrorResponse): void {
        this.error = new HttpErrorResponseState(error);
    }

    getError(): HttpErrorResponseState {
        return this.error;
    }

    isNotFoundError(): boolean {
        return _.get(this.getError(), "status") == NOT_FOUND;
    }

    hasError(): boolean {
        return !_.isUndefined(this.error);
    }

    getTokens(): Token[] {
        return this.tokens;
    }

    hasTokens(): boolean {
        return !_.isUndefined(this.getTokens());
    }

    setInitalize(initialized: boolean): void {
        this.initialized = initialized;
    }

    isInitialized(): boolean {
        return this.initialized;
    }

    reset(): void {
        this.initialized = false;
        this.tokens = [];
        this.error = undefined;
    }

}

















