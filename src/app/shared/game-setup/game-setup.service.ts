import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, throwError } from "rxjs";
import { RungGeneratorService } from "../rung-generator/rung-generator.service";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";

@Injectable()
export class GameSetupService {
    static readonly ERROR_MISSING_REQUIRED_PARAMETERS: string = "MISSING_REQUIRED_PARAMETERS";
    private debug: boolean = false;
    private legs: Leg[] = [];
    private rungs: RungContainer[] = [];
    private description: string = "";

    constructor(private rungGeneratorService: RungGeneratorService) {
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

    hasLegs(): boolean {
        return this.getTotalLegs() > 0;
    }

    getLegsObservable(): Observable<Leg[]> {
        return of(this.getLegs());
    }

    getDataToString(): string {
        return JSON.stringify(this.getLegs());
    }

    setDescription(description: string): void {
        this.description = _.trim(description);
    }

    getDescription(): string {
        return this.description;
    }

    hasDescription(): boolean {
        return !(!this.getDescription() || 0 === this.getDescription().length);
    }

    setDebugMode(debug: boolean): void {
        this.debug = debug;
    }

    getGeneratedRungs(): RungContainer[] {
        return this.rungs;
    }

    hasRungs(): boolean {
        return this.getTotalRungs() > 0;
    }

    getTotalRungs(): number {
        return _.size(this.getGeneratedRungs());
    }

    isLegModified(): boolean {
        return this.hasLegs() && this.getTotalLegs() != this.getTotalRungs();
    }

    isValidLegs(): boolean {
        const values = _.filter(this.getLegs(), (leg: Leg) => {
            return _.trim(leg.name) == "";
        });
        return values.length == 0;
    }

    isValidBets(): boolean {
        const values = _.filter(this.getLegs(), (leg: Leg) => {
            return _.trim(leg.bet) == "";
        });
        return values.length == 0;
    }

    draw(): void {
        this.rungGeneratorService.draw(this.getLegs())
            .subscribe((rungs) => {
                this.rungs = rungs;
            });
    }

    isDebugMode(): boolean {
        return this.debug;
    }
}


