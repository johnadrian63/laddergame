import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, of, from, throwError } from "rxjs";
import { map, finalize, catchError } from "rxjs/operators";
import { NOT_FOUND } from "http-status-codes";
import { ContentRungModelService } from "../../model/content/content-rung-model.service.ts";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { Rung, RungLegData } from "../../model/types/rung";
@Injectable()
export class RungViewerAppService {
    private rungLegData: RungLegData;
    private initialized: boolean = false;
    private error: HttpErrorResponse;

    constructor(private contentRungModelService: ContentRungModelService) {

    }

    isInitialized(): boolean {
        return this.initialized;
    }

    setInitialize(initialized: boolean): void {
        this.initialized = initialized;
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

    getErrorStatus(): number {
        return _.get(this.getError(), "status");
    }
}

















