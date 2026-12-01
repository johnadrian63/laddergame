import { get, size, remove, last, cloneDeep, has, isUndefined, trim, filter, pick, map, chain, assign } from "lodash-es";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, of, throwError } from "rxjs";

import { Rung } from "../../model/types/rung";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { RungGeneratorService } from "../rung-generator/rung-generator.service";
import { HttpErrorResponseState } from "../../core/handler/http-error-response-state";

@Injectable()
export class GameSetupService {
    static readonly ERROR_MISSING_REQUIRED_PARAMETERS: string = "MISSING_REQUIRED_PARAMETERS";

    private debug: boolean = false;
    private legs: Leg[] = [];
    private originalLegs: Leg[] = [];
    private rung!: Rung | undefined;
    private rungNodes: RungContainer[] = [];
    private error!: HttpErrorResponseState | undefined;
    private description: string = "";

    constructor(
        private rungGeneratorService: RungGeneratorService
    ) { }

    reset(): void {
        this.legs = [];
        this.rung = undefined;
        this.rungNodes = [];
        this.description = "";
    }

    addLeg(leg: Leg): Observable<Leg[]> {
        if (!has(leg, "name")) {
            return throwError(
                GameSetupService.ERROR_MISSING_REQUIRED_PARAMETERS
            );
        }
        leg.id = get(last(this.getLegs()), "id", 0) + 1;

        this.legs.push(leg);

        console.log(
            "New player added: " + " Name: " + leg.name + " Rung color: ",
            leg.color + " Player List: ",
            this.getLegs()
        );

        return of(this.legs);
    }

    removeLeg(leg: Leg): Observable<Leg[]> {
        remove(this.getLegs(), (item: Leg) => {
            if (this.hasRungId()) {
                return item.legRungMatchId == leg.legRungMatchId;
            }

            return leg.id == item.id;
        });

        return of(this.legs);
    }

    getTotalLegs(): number {
        return size(this.getLegs());
    }

    getLegs(): Leg[] {
        return this.legs;
    }

    setLegs(legs: Leg[]): void {
        this.legs = legs;
    }

    hasLegs(): boolean {
        return this.getTotalLegs() > 0;
    }

    setOriginalLegs(legs: Leg[]): void {
        this.originalLegs = cloneDeep(legs);
    }

    getOriginalLegs(): Leg[] {
        return this.originalLegs;
    }

    getLegsObservable(): Observable<Leg[]> {
        return of(this.getLegs());
    }

    getDataToString(): string {
        return JSON.stringify(this.getLegs());
    }

    setDescription(description: string | undefined): void {
        this.description = trim(description);
    }

    getDescription(): string {
        return this.description;
    }

    hasDescription(): boolean {
        return (
            !isUndefined(this.getDescription()) &&
            this.getDescription().length > 0
        );
    }

    setDebugMode(debug: boolean): void {
        this.debug = debug;
    }

    getGeneratedRungs(): RungContainer[] {
        return this.rungNodes;
    }

    limitRungs(rungs: RungContainer[], limit: number): RungContainer[] {
        return rungs?.map((rung) => {
            return { ...rung, list: rung?.list?.slice(0, limit) };
        });
    }

    setRungNodes(rungNodes: RungContainer[]): void {
        this.rungNodes = rungNodes;
    }

    setRung(rung: Rung): void {
        this.rung = rung;
    }

    getRung(): Rung | undefined {
        return this.rung;
    }

    hasRungs(): boolean {
        return this.getTotalRungs() > 0;
    }

    hasRungId(): boolean {
        return has(this.getRung(), "rungId");
    }

    getRungId(): number {
        return get(this.getRung(), "rungId");
    }

    getTotalRungs(): number {
        return size(this.getGeneratedRungs());
    }

    isLegModified(): boolean {
        return this.hasLegs() && this.getTotalLegs() != this.getTotalRungs();
    }

    isValidLegs(): boolean {
        const values = filter(this.getLegs(), (leg: Leg) => {
            return trim(leg.name) == "";
        });
        return values.length == 0;
    }

    isValidBets(): boolean {
        const values = filter(this.getLegs(), (leg: Leg) => {
            return trim(leg.bet) == "";
        });
        return values.length == 0;
    }

    draw(): void {
        const TOTAL_ROWS = 22;

        this.rungGeneratorService
            .draw(this.getLegs(), TOTAL_ROWS)
            .subscribe((rungNodes) => {
                this.rungNodes = rungNodes;
            });
    }

    getParsedLegs(): Leg[] {
        return map(this.getLegs(), (leg: Leg) => {
            let legRungMatch = new Leg();
            legRungMatch = pick(leg, [
                "name",
                "bet",
                "ideogramId",
                "color",
                "legRungMatchId",
            ]);
            return legRungMatch;
        });
    }

    randomizeLegs(): void {
        let participantList = chain(this.getLegs())
            .map((leg: Leg) => {
                return pick(leg, ["name", "color"]);
            })
            .shuffle()
            .value();

        let betList = chain(this.getLegs())
            .map((leg: Leg) => {
                return pick(leg, ["bet", "ideogramId"]);
            })
            .shuffle()
            .value();

        let buildList = map(this.getLegs(), (leg: Leg, index: number) => {
            const currentItem = pick(leg, ["id", "legRungMatchId"]);
            return assign(
                {},
                currentItem,
                participantList[index],
                betList[index]
            );
        });

        this.legs = buildList;
    }

    setError(error: HttpErrorResponse | undefined): void {
        this.error = new HttpErrorResponseState(error!);
    }

    hasError(): boolean {
        return !isUndefined(this.error);
    }

    isDebugMode(): boolean {
        return this.debug;
    }
}

export class LegChangesList {
    deleted?: Leg[];
    modified?: Leg[];
    added?: Leg[];
}
