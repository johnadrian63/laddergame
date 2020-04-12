import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, of, from, throwError } from "rxjs";
import { map, finalize, catchError } from "rxjs/operators";
import { INTERNAL_SERVER_ERROR } from "http-status-codes";
import { ContentRungModelService } from "../../model/content/content-rung-model.service";
import { IdentityRungModelService, DeleteRungParams } from "../../model/identity/identity-rung-model.service";
import { Rung } from "../../model/types/rung";

@Injectable()
export class RungListAppService {
    private currentList: Rung[];
    private initialized: boolean = false;
    private error: string;
    static readonly ERROR_EMPTY = "ERROR_EMPTY";
    static readonly ERROR_UNAVAILABLE = "ERROR_UNAVAILABLE";
    private loadingDelete: boolean = false;
    constructor(private contentRungModelService: ContentRungModelService,
                private identityRungModelService: IdentityRungModelService) {
    }

    getList(accountId: number): Observable<Rung[]> {
        this.error = undefined;
        return this.contentRungModelService.getRungAccountList(accountId)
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
                    this.initialized = true;
                })
            );
    }

    isInitialized(): boolean {
        return this.initialized;
    }

    getCurrentList(): Rung[] {
        return this.currentList;
    }
    
    isErrorEmpty(): boolean {
        return this.error ==  RungListAppService.ERROR_EMPTY;
    }

    isErrorUnvailable(): boolean {
        return this.error ==  RungListAppService.ERROR_UNAVAILABLE;
    }

    setError(error: HttpErrorResponse): void {
        if (_.get(error, "status") < INTERNAL_SERVER_ERROR) {
            this.error = RungListAppService.ERROR_EMPTY;
            return;
        }

        this.error = RungListAppService.ERROR_UNAVAILABLE;
    }

    isLoadingDelete(): boolean {
        return this.loadingDelete;
    }

    setLoadingDelete(loading: boolean): void {
        this.loadingDelete = loading;
    }

    remove(rungId: number, params: DeleteRungParams): Observable<Rung> {
        this.setLoadingDelete(true);
        this.contentRungModelService.deleteCache();
        this.error = undefined;
        return this.identityRungModelService.remove(rungId, params)
            .pipe(
                map((response) => {
                    return response;
                }),
                finalize(() => {
                    this.setLoadingDelete(false);
                })
            );
    }
}

















