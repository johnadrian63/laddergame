import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, from } from "rxjs";
import { map } from "rxjs/operators";
import { Leg, RungContainer, generateRungs } from "./rung-util";
@Injectable()
export class RungGeneratorService {
    static readonly TOTAL_ROWS = 20;
    private currentList: RungContainer[];
    constructor() {
    }

    getRungs(): RungContainer[] {
        return this.currentList;
    }

    generateRungs(totalPlayers: number, totalRows: number = RungGeneratorService.TOTAL_ROWS): Observable<RungContainer[]> {
        return of(generateRungs(totalPlayers, totalRows))
            .pipe(map((list) => {
                this.currentList = list;
                return list;
            }));
    }

    draw(legs: Leg[], rows: number = RungGeneratorService.TOTAL_ROWS): Observable<RungContainer[]> {
        const totalLegs = _.size(legs);
        return this.generateRungs(totalLegs);
    }
}

















