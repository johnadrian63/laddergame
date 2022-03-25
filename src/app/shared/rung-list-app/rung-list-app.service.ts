import { isUndefined, assign } from "lodash-es";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, of, from, throwError } from "rxjs";
import { map, finalize, catchError } from "rxjs/operators";
import { INTERNAL_SERVER_ERROR } from "http-status-codes";
import {
    ContentRungModelService,
    GetRungAccountParams,
    GetRungAccountCountParams,
} from "../../model/content/content-rung-model.service";
import {
    IdentityRungModelService,
    DeleteRungParams,
} from "../../model/identity/identity-rung-model.service";
import { Rung } from "../../model/types/rung";
import { HttpErrorResponseState } from "../../core/handler/http-error-response-state";

@Injectable()
export class RungListAppService {
    static readonly ERROR_EMPTY = "ERROR_EMPTY";
    static readonly ERROR_UNAVAILABLE = "ERROR_UNAVAILABLE";
    static readonly DEFAULT_PAGE: number = 1;
    static readonly DEFAULT_PAGE_SIZE: number = 20;
    static readonly PAGE_SIZES: number[] = [20, 50, 100];

    private currentList: Rung[] = [];
    private currentCount: number = 0;
    private initialized: boolean = false;
    private error: HttpErrorResponseState;
    private loadingDelete: boolean = false;
    private loadingGet: boolean = true;
    private currentParams: GetRungAccountParams = {};

    constructor(
        private contentRungModelService: ContentRungModelService,
        private identityRungModelService: IdentityRungModelService
    ) {}

    getList(
        accountId: number,
        params: GetRungAccountParams
    ): Observable<Rung[]> {
        this.error = undefined;
        this.loadingGet = true;
        this.updateParams(params);
        return this.contentRungModelService
            .getRungAccountList(accountId, params)
            .pipe(
                catchError((error: HttpErrorResponse) => {
                    this.currentList = undefined;
                    this.setError(error);
                    return throwError(error);
                }),
                map((currentList: Rung[]) => {
                    this.currentList = currentList;
                    return currentList;
                }),
                finalize(() => {
                    this.loadingGet = false;
                    this.initialized = true;
                })
            );
    }

    getListCount(
        accountId: number,
        params: GetRungAccountCountParams
    ): Observable<number> {
        return this.contentRungModelService
            .getRungAccountListCount(accountId, params)
            .pipe(
                map((count) => {
                    this.currentCount = count;
                    return count;
                })
            );
    }

    getCurentParams(): GetRungAccountParams {
        return this.currentParams;
    }

    updateParams(params: object = {}): GetRungAccountParams {
        this.currentParams = assign({}, this.currentParams, params);
        return this.currentParams;
    }

    isInitialized(): boolean {
        return this.initialized;
    }

    getCurrentList(): Rung[] {
        return this.currentList;
    }

    getCurrentCount(): number {
        return this.currentCount;
    }

    getPageSizes(): number[] {
        return RungListAppService.PAGE_SIZES;
    }

    hasError(): boolean {
        return !isUndefined(this.error);
    }

    isErrorEmpty(): boolean {
        return this.hasError() && this.getError().isErrorNotFound();
    }

    isErrorUnvailable(): boolean {
        return this.hasError() && this.getError().isError5xx();
    }

    setError(error: HttpErrorResponse): void {
        this.error = new HttpErrorResponseState(error);
    }

    getError(): HttpErrorResponseState {
        return this.error;
    }

    isLoadingDelete(): boolean {
        return this.loadingDelete;
    }

    isLoadingGet(): boolean {
        return this.loadingGet;
    }

    setLoadingDelete(loading: boolean): void {
        this.loadingDelete = loading;
    }

    remove(rungId: number, params: DeleteRungParams): Observable<Rung> {
        this.setLoadingDelete(true);
        this.contentRungModelService.deleteCache();
        this.error = undefined;
        return this.identityRungModelService.remove(rungId, params).pipe(
            map((response) => {
                return response;
            }),
            finalize(() => {
                this.setLoadingDelete(false);
            })
        );
    }
}
