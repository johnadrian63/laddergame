import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, of, from, throwError } from "rxjs";
import { map, finalize, catchError } from "rxjs/operators";
import { NOT_FOUND } from "http-status-codes";
import { ContentRungModelService } from "../../model/content/content-rung-model.service.ts";
import { ContentPurchaseTokenModelService } from "../../model/content/content-purchase-token-model.service.ts";
import { ProgressRungModelService, PostProgressRung } from "../../model/progress/progress-rung-model.service.ts";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { Rung, RungLegData } from "../../model/types/rung";
@Injectable()
export class RungViewerAppService {
    private rungLegData: RungLegData;
    private initialized: boolean = false;
    private starting: boolean = false;
    private error: HttpErrorResponse;

    constructor(private contentRungModelService: ContentRungModelService,
                private contentPurchaseTokenModelService: ContentPurchaseTokenModelService,
                private progressRungModelService: ProgressRungModelService) {

    }

    isInitialized(): boolean {
        return this.initialized;
    }

    setInitialize(initialized: boolean): void {
        this.initialized = initialized;
    }

    setStarting(starting: boolean): void {
        this.starting = starting;
    }

    isStarting(): boolean {
        return this.starting;
    }

    getData(hashKey: string): Observable<RungLegData> {
        this.setInitialize(false);
        this.setError(undefined);
        this.setRungLegData(undefined);
        return this.contentRungModelService.getRungLegsDataByHashKey(hashKey)
            .pipe(
                catchError((error) => {
                    this.setError(error);
                    return throwError(error);
                }),
                map((data) => {
                    this.setRungLegData(data);
                    return data;
                }),
                finalize(() => {
                    this.setInitialize(true);
                })
            );
    }

    getRungLegData(): RungLegData {
        return this.rungLegData;
    }

    setRungLegData(rungLegData: RungLegData): void {
        this.rungLegData = rungLegData;
    }

    hasRungLegData(): boolean {
        return !_.isUndefined(this.rungLegData);
    }

    getError(): HttpErrorResponse {
        return this.error;
    }

    setError(error: HttpErrorResponse): void {
        this.error = error;
    }

    hasError(): boolean {
        return !_.isUndefined(this.error);
    }

    isEmpty(): boolean {
        return this.hasError() && this.getErrorStatus() == NOT_FOUND;
    }

    isUnvailable(): boolean {
        return this.hasError() && this.getErrorStatus() != NOT_FOUND; 
    }

    play(rungId: number, params: PostProgressRung): Observable<Rung> {
        this.setStarting(true);
        this.contentPurchaseTokenModelService.deleteCache();
        return this.progressRungModelService.postStarted(rungId, params)
            .pipe(
                finalize(() => {
                    this.contentRungModelService.deleteCache();
                    this.setStarting(false);
                })
            );
    }

    getErrorStatus(): number {
        return _.get(this.getError(), "status");
    }
}

















