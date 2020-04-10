import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, throwError } from "rxjs";
import { Leg } from "../../shared/rung-generator/rung-util";
@Injectable()
export class GameSetupService {
    static readonly ERROR_MISSING_REQUIRED_PARAMETERS: string = "MISSING_REQUIRED_PARAMETERS";
    private debug: boolean = false;
    private legs: Leg[] = [];
    private description: string = "";
    constructor() {
    }

    addLeg(leg: Leg): Observable<Leg[]> {
        if (!_.has(leg, "name")) {
            return throwError(GameSetupService.ERROR_MISSING_REQUIRED_PARAMETERS);
        }
        leg.id = _.get(_.last(this.getLegs()), "id", 0) + 1;
        
        this.legs.push(leg);
        this.legs = [].concat(this.legs);
        console.log("New player added: "
            + " Name: " + leg.name
            + " Rung color: ", leg.color
            + " Player List: ", this.getLegs());
        return of(this.legs);
    }

    removeLeg(id: number): Observable<Leg[]> {
        _.remove(this.legs, {
            id: id
        });

        this.legs = [].concat(this.legs);
        return of(this.legs);
    }

    getTotalLegs(): number {
        return _.size(this.getLegs());
    }

    getLegs(): Leg[] {
        return this.legs;
    }

    getLegsObservable(): Observable<Leg[]> {
        return of(this.getLegs());
    }

    getDataToString(): string {
        return JSON.stringify(this.getLegs());
    }

    setDescription(description: string): void {
        console.log("DESCRIPTION: ", description);
        this.description = description;
    }

    getDescription(): string {
        return this.description;
    }

    setDebugMode(debug: boolean): void {
        this.debug = debug;
    }

    isDebugMode(): boolean {
        return this.debug;
    }
}


