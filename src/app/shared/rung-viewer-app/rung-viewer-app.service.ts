import { get, isUndefined } from "lodash-es";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, of } from "rxjs";
import { finalize } from "rxjs/operators";

import { STATUS_TRUE } from "../../model/types/flag";
import { Rung, RungLegData } from "../../model/types/rung";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { HttpErrorResponseState } from "../../core/handler/http-error-response-state";

@Injectable()
export class RungViewerAppService {
    private rungLegData!: RungLegData | undefined;
    private initialized: boolean = false;
    private starting: boolean = false;
    private playing: boolean = false;
    private completed: boolean = false;
    private error!: HttpErrorResponseState;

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
        this.rungLegData.legs = legs;
        return of(undefined).pipe(
            finalize(() => {
                this.setInitialize(true);
                this.setPlaying(false);
            })
        );
    }

    getRungLegData(): RungLegData | undefined {
        return this.rungLegData;
    }

    setRungLegData(rungLegData: RungLegData | undefined): void {
        this.rungLegData = rungLegData;
    }

    hasRungLegData(): boolean {
        return !isUndefined(this.rungLegData);
    }

    getRung(): Rung {
        return get(this.getRungLegData(), "rung");
    }

    getRungId(): number {
        return get(this.getRung(), "rungId");
    }

    getRungNodes(): RungContainer[] {
        return get(this.getRung(), "rungNodes");
    }

    getLegs(): Leg[] {
        return get(this.getRungLegData(), "legs", []);
    }

    getError(): HttpErrorResponseState {
        return this.error;
    }

    setError(error: HttpErrorResponse | undefined): void {
        this.error = new HttpErrorResponseState(error!);
    }

    hasError(): boolean {
        return !isUndefined(this.error);
    }

    isEmpty(): boolean {
        return this.hasError() && this.getError().isErrorNotFound();
    }

    isUnvailable(): boolean {
        return this.hasError() && this.getError().isError5xx();
    }

    isStarted(): boolean {
        return (
            get(this.getRung(), "completed") != STATUS_TRUE &&
            get(this.getRung(), "started") == STATUS_TRUE
        );
    }

    setPlaying(playing: boolean): void {
        this.playing = playing;
    }

    isPlaying(): boolean {
        return this.playing;
    }

    setCompleted(completed: boolean): void {
        this.completed = completed;
    }

    isCompleted(): boolean {
        return this.completed;
    }

    getErrorStatus(): number {
        return get(this.getError(), "status");
    }
}
