import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, of, throwError } from "rxjs";
import { flatMap, finalize, catchError } from "rxjs/operators";
import { RungGeneratorService } from "../rung-generator/rung-generator.service";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { Rung, LegRungMatch } from "../../model/types/rung";
import { IdentityRungModelService, PostRungParams } from "../../model/identity/identity-rung-model.service";
import { ContentRungModelService } from "../../model/content/content-rung-model.service";
import { GameSetupStateService } from "./game-setup-state.service";

@Injectable()
export class GameSetupService {
    static readonly ERROR_MISSING_REQUIRED_PARAMETERS: string = "MISSING_REQUIRED_PARAMETERS";
    private debug: boolean = false;
    private legs: Leg[] = [];
    private rungs: RungContainer[] = [];
    private error: HttpErrorResponse;
    private description: string = "";
    constructor(private rungGeneratorService: RungGeneratorService,
                private contentRungModelService: ContentRungModelService,
                private identityRungModelService: IdentityRungModelService,
                private gameSetupStateService: GameSetupStateService) {
    }


    initializeByHashKey(hashKey: string): void {
        this.contentRungModelService.getRungLegsDataByHashKey(hashKey)
            .subscribe((rungLegData) => {
                const rung = _.get(rungLegData, "rung");
                const legs = _.get(rungLegData, "legs");
                this.setLegs(legs);
                this.setRungs(_.get(rung, "rungNodes"));
                this.setDescription(_.get(rung, "description"));
            });
    }

    reset(): void{
        this.legs = [];
        this.rungs = [];
        this.description = "";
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

    setLegs(legs: Leg[]): void {
        this.legs = legs;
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
        return !_.isUndefined(this.getDescription()) && this.getDescription().length > 0;
    }

    setDebugMode(debug: boolean): void {
        this.debug = debug;
    }

    getGeneratedRungs(): RungContainer[] {
        return this.rungs;
    }

    setRungs(rungs: RungContainer[]): void {
        this.rungs = rungs;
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

    
    getParsedLegs(): LegRungMatch[] {
        return _.map(this.getLegs(), (leg: Leg) => {
            let legRungMatch = new LegRungMatch();
            legRungMatch = _.pick(leg, ["name", "bet", "ideogramId", "color"]);
            return legRungMatch;
        });
    }

    save(params: PostRungParams): Observable<Rung> {
        this.gameSetupStateService.setLoading(true);
        this.setError(undefined);
        return this.identityRungModelService.post(params)
            .pipe(flatMap((rung: Rung) => {
                const rungId = _.get(rung, "rungId");
                const legParams = {
                    legs: this.getParsedLegs()
                };
                return this.identityRungModelService.postLeg(rungId, legParams)
            }), finalize(() => {
                this.contentRungModelService.deleteCache();
                this.gameSetupStateService.setLoading(false);
            }), catchError((error) => {
                this.setError(error);
                return throwError(error);
            }));
    }

    setError(error: HttpErrorResponse): void {
        this.error = error;
    }

    hasError(): boolean {
        return !_.isUndefined(this.error);
    }

    isDebugMode(): boolean {
        return this.debug;
    }
}


