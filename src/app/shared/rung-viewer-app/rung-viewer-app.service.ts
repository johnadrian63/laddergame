import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, of, from, throwError } from "rxjs";
import { map, finalize, catchError, tap } from "rxjs/operators";
import { NOT_FOUND } from "http-status-codes";
import { ContentRungModelService } from "../../model/content/content-rung-model.service.ts";
import {
    ProgressRungModelService,
    PostProgressRung,
} from "../../model/progress/progress-rung-model.service.ts";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { RungGeneratorService } from "../../shared/rung-generator/rung-generator.service";
import { LegRungMatch, Rung, RungLegData } from "../../model/types/rung";
import { STATUS_TRUE } from "../../model/types/flag";
import { HttpErrorResponseState } from "../../core/handler/http-error-response-state";

@Injectable()
export class RungViewerAppService {
    private rungLegData: RungLegData;
    private initialized: boolean = false;
    private starting: boolean = false;
    private played: boolean = false;
    private error: HttpErrorResponseState;

    constructor(
        private contentRungModelService: ContentRungModelService,
        private progressRungModelService: ProgressRungModelService,
        private rungGeneratorService: RungGeneratorService
    ) {}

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

    initializeByRungs(legs: Leg[], rungs: RungContainer[]): Observable<any> {
        this.rungLegData = new RungLegData();
        this.rungLegData.rung = new Rung();
        this.rungLegData.rung.rungNodes = rungs;
        this.rungLegData.legs = legs as LegRungMatch[];
        return of(undefined).pipe(
            tap(() => {
                this.setInitialize(true);
                this.setPlayed(false);
            })
        );
    }

    getData(hashKey: string): Observable<RungLegData> {
        this.setInitialize(false);
        this.setError(undefined);
        this.setRungLegData(undefined);
        return this.contentRungModelService
            .getRungLegsDataByHashKey(hashKey)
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
                    this.setPlayed(this.isCompleted() || this.isStarted());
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

    getRung(): Rung {
        return _.get(this.getRungLegData(), "rung");
    }

    getRungId(): number {
        return _.get(this.getRung(), "rungId");
    }

    getRungNodes(): RungContainer[] {
        return _.get(this.getRung(), "rungNodes");
    }

    getLegs(): Leg[] {
        return _.get(this.getRungLegData(), "legs", []);
    }

    getError(): HttpErrorResponseState {
        return this.error;
    }

    setError(error: HttpErrorResponse): void {
        this.error = new HttpErrorResponseState(error);
    }

    hasError(): boolean {
        return !_.isUndefined(this.error);
    }

    isEmpty(): boolean {
        return this.hasError() && this.getError().isErrorNotFound();
    }

    isUnvailable(): boolean {
        return this.hasError() && this.getError().isError5xx();
    }

    isStarted(): boolean {
        return (
            _.get(this.getRung(), "completed") != STATUS_TRUE &&
            _.get(this.getRung(), "started") == STATUS_TRUE
        );
    }

    isCompleted(): boolean {
        return _.get(this.getRung(), "completed") == STATUS_TRUE;
    }

    play(rungId: number, params: PostProgressRung): Observable<Rung> {
        this.rungGeneratorService.play();
        return of(undefined);
        /*         if (this.isPlayed()) {
            this.rungGeneratorService.play();
            return of(this.getRung());
        }
        this.setStarting(true);
        this.rungGeneratorService.play();
        return this.progressRungModelService.postStarted(rungId, params).pipe(
            finalize(() => {
                this.setPlayed(true);
                this.rungGeneratorService.play();
                this.contentRungModelService.deleteCache();
                this.setStarting(false);
            })
        );
 */
    }

    setPlayed(played: boolean): void {
        this.played = played;
    }

    isPlayed(): boolean {
        return this.played;
    }

    getErrorStatus(): number {
        return _.get(this.getError(), "status");
    }
}
