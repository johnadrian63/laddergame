import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, throwError } from "rxjs";
import { LegItem } from "../../model/types/leg-item";
@Injectable()
export class GameSetupService {
    static readonly ERROR_MISSING_REQUIRED_PARAMETERS: string = "MISSING_REQUIRED_PARAMETERS";
    private debug: boolean = false;
    private legs: LegItem[] = [];
    constructor() {
    }

    addLeg(leg: LegItem): Observable<LegItem[]> {
        if (!_.has(leg, "name")) {
            return throwError(GameSetupService.ERROR_MISSING_REQUIRED_PARAMETERS);
        }
        leg.id = _.get(_.last(this.getLegs()), "id", 0) + 1;
        this.legs.push(leg);
        console.log("New player added: "
            + " Name: " + leg.name
            + " Rung color: ", leg.lineColor
            + " Player List: ", this.getLegs());
        return of(this.legs);
    }

    removeLeg(id: number): Observable<LegItem[]> {
        _.remove(this.legs, {
            id: id
        });
        return of(this.legs);
    }

    getTotalLegs(): number {
        return _.size(this.getLegs());
    }

    getLegs(): LegItem[] {
        return this.legs;
    }

    getLegsObservable(): Observable<LegItem[]> {
        return of(this.getLegs());
    }

    getDataToString(): string {
        return JSON.stringify(this.getLegs());
    }

    setDebugMode(debug: boolean): void {
        this.debug = debug;
    }

    isDebugMode(): boolean {
        return this.debug;
    }
}


