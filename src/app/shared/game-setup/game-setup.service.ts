import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, forkJoin, of, throwError } from "rxjs";
import { flatMap, finalize, catchError } from "rxjs/operators";
import { RungGeneratorService } from "../rung-generator/rung-generator.service";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { Rung, LegRungMatch } from "../../model/types/rung";
import { IdentityRungModelService, PostRungParams } from "../../model/identity/identity-rung-model.service";
import { ContentRungModelService } from "../../model/content/content-rung-model.service";
import { GameSetupStateService } from "./game-setup-state.service";
import { HttpErrorResponseState } from "../../core/handler/http-error-response-state";

@Injectable()
export class GameSetupService {
    static readonly ERROR_MISSING_REQUIRED_PARAMETERS: string = "MISSING_REQUIRED_PARAMETERS";
    private debug: boolean = false;
    private legs: Leg[] = [];
    private originalLegs: Leg[] = [];
    private rung: Rung;
    private rungNodes: RungContainer[] = [];
    private error: HttpErrorResponseState;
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
                this.setOriginalLegs(legs);
                this.setRung(rung);
                this.setRungNodes(_.get(rung, "rungNodes"));
                this.setDescription(_.get(rung, "description"));
            });
    }

    reset(): void{
        this.legs = [];
        this.rung = undefined;
        this.rungNodes = [];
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

    removeLeg(leg: Leg): Observable<Leg[]> {
        _.remove(this.getLegs(), (item: Leg) => {
            if (this.hasRungId()) {
                return item.legRungMatchId == leg.legRungMatchId;
            }
            return leg.id == item.id;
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
        console.log("update legs: ", legs);
        this.legs = legs;
    }

    hasLegs(): boolean {
        return this.getTotalLegs() > 0;
    }

    setOriginalLegs(legs: Leg[]): void {
        this.originalLegs = _.cloneDeep(legs);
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
        return this.rungNodes;
    }

    setRungNodes(rungNodes: RungContainer[]): void {
        this.rungNodes = rungNodes;
    }

    setRung(rung: Rung): void {
        this.rung = rung;
    }

    getRung(): Rung {
        return this.rung;
    }

    hasRungs(): boolean {
        return this.getTotalRungs() > 0;
    }

    hasRungId(): boolean {
        return _.has(this.getRung(), "rungId");
    }

    getRungId(): number {
        return _.get(this.getRung(), "rungId");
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
        this.rungGeneratorService.draw(this.getLegs(), this.getTotalLegs() * 2)
            .subscribe((rungNodes) => {
                this.rungNodes = rungNodes;
            });
    }
    
    getParsedLegs(): LegRungMatch[] {
        return _.map(this.getLegs(), (leg: Leg) => {
            let legRungMatch = new LegRungMatch();
            legRungMatch = _.pick(leg, [
                "name", 
                "bet", 
                "ideogramId", 
                "color", 
                "legRungMatchId"
            ]);
            return legRungMatch;
        });
    }

    save(params: PostRungParams): Observable<Rung> {
        this.gameSetupStateService.setLoading(true);
        this.error = undefined;
        let rungObservable = this.identityRungModelService.post(params);
        if (this.hasRungId()) {
            rungObservable = this.identityRungModelService.put(this.getRungId(), params);
        }

        return rungObservable
            .pipe(flatMap((rung: Rung) => {
                const rungId = _.get(rung, "rungId");
                const legParams = {
                    legs: this.getParsedLegs()
                };
                if (this.hasRungId()) {
                    return this.updateLegs(rungId, params);
                }
                return this.identityRungModelService.postLeg(rungId, legParams);
            }), finalize(() => {
                this.contentRungModelService.deleteCache();
                this.gameSetupStateService.setLoading(false);
            }), catchError((error) => {
                this.setError(error);
                return throwError(error);
            }));
    }

    private getLegChangesList(): LegChangesList {
        const legChanges = new LegChangesList();
        const matchedFields = [
            "name",
            "bet",
            "ideogramId",
            "color",
        ];
        const currentLegRungMatchIds = _.map(this.getLegs(), "legRungMatchId");
        legChanges.deleted = _.filter(this.getOriginalLegs(), (leg: Leg) => {
            return !_.includes(currentLegRungMatchIds, leg.legRungMatchId);
        });

        legChanges.modified = _.reduce(this.getLegs(), (acc, leg, key) => {
            let previousLeg = _.find(this.getOriginalLegs(), (originalLeg: Leg) => {
                return _.has(originalLeg, "legRungMatchId")
                    && leg.legRungMatchId == originalLeg.legRungMatchId;
            });

            if (!_.isEmpty(previousLeg)) {
                const previousValue = _.pick(previousLeg, matchedFields);
                const currentValue = _.pick(leg, matchedFields);
                if (!_.isEqual(previousValue, currentValue)) {
                    acc.push(leg);
                    return acc;
                }
            }
            return acc;
        }, []);

        legChanges.added = _.filter(this.getLegs(), (leg: Leg) => {
            return !_.has(leg, "legRungMatchId");
        });
        return legChanges;
    }

    private updateLegs(rungId: number, params: object): Observable<any> {
        const accountId = _.get(params, "accountId");
        const legChangesList = this.getLegChangesList();
        let observables = [];

        if (!_.isEmpty(legChangesList.modified)) {
            observables.push(this.identityRungModelService.putLeg(rungId, {
                accountId: accountId,
                legs: legChangesList.modified
            }));
        }

        if (!_.isEmpty(legChangesList.deleted)) {
            const deletedLegRungMatchIds = _.map(legChangesList.deleted, "legRungMatchId");
            observables.push(this.identityRungModelService.removeLegs(rungId, {
                accountId: accountId,
                legRungMatchIds: deletedLegRungMatchIds.join(",")
            }));
        }

        if (!_.isEmpty(legChangesList.added)) {
            observables.push(this.identityRungModelService.postLeg(rungId, {
                accountId: accountId,
                legs: legChangesList.added
            }));
        }

        if (observables.length > 0 ) {
            return forkJoin(observables);
        }
        
        return of(undefined);
    }

    randomizeLegs(): void {
        let participantList = _.chain(this.getLegs())
            .map((leg: Leg) => {
                return _.pick(leg, ["name", "color"]);
            })
            .shuffle()
            .value();

        let betList = _.chain(this.getLegs())
            .map((leg: Leg) => {
                return _.pick(leg, ["bet", "ideogramId"]);
            })
            .shuffle()
            .value();

        let buildList = _.map(this.getLegs(), (leg: Leg, index: number) => {
            const currentItem = _.pick(leg, ["id", "legRungMatchId"]);
            return _.assign({}, currentItem, participantList[index], betList[index]);
        });

        this.legs = buildList;
    }

    setError(error: HttpErrorResponse): void {
        this.error = new HttpErrorResponseState(error);
    }

    hasError(): boolean {
        return !_.isUndefined(this.error);
    }

    isDebugMode(): boolean {
        return this.debug;
    }
}


export class LegChangesList {
    deleted?: LegRungMatch[];
    modified?: LegRungMatch[];
    added?: LegRungMatch[];
}


