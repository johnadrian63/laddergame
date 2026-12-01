import { size } from "lodash-es";
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { Observable, of, Subscription } from "rxjs";

import { Emitter } from "../../core/emitter/emitter";
import { Leg, RungContainer, generateRungs } from "./rung-util";

@Injectable({
    providedIn: "root",
})
export class RungGeneratorService {
    static readonly TOTAL_ROWS = 50;
    static readonly EVENT_PLAY = "eventOnPlay";
    private currentList!: RungContainer[];
    private emitter: Emitter = new Emitter(Emitter.TYPE_EMITTER);
    constructor() { }

    getRungs(): RungContainer[] {
        return this.currentList;
    }

    generateRungs(
        totalPlayers: number,
        totalRows: number = RungGeneratorService.TOTAL_ROWS
    ): Observable<RungContainer[]> {
        return of(generateRungs(totalPlayers, totalRows)).pipe(
            map((list) => {
                this.currentList = list;
                return list;
            })
        );
    }

    draw(
        legs: Leg[],
        rows: number = RungGeneratorService.TOTAL_ROWS
    ): Observable<RungContainer[]> {
        const totalLegs = size(legs);
        return this.generateRungs(totalLegs, rows);
    }

    play(): void {
        this.publish(RungGeneratorService.EVENT_PLAY);
    }

    getObservable(eventName: string): Observable<any> {
        return this.emitter.getObservable(eventName);
    }

    publish(eventName: string, data?: any): void {
        this.emitter.publish(eventName, data);
    }

    subscribe(
        eventName: string,
        successFn: (data: any) => void,
        errorFn: (e: any) => void
    ): Subscription {
        return this.emitter.subscribe(eventName, successFn, errorFn);
    }

    destroy(): void {
        this.emitter.destroy();
    }
}
