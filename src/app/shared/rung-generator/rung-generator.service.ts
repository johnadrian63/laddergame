import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, from } from "rxjs";
import { RungContainer, generateRungs } from "./rung-util";
@Injectable()
export class RungGeneratorService {
    constructor() {
    }

    generateRungs(totalPlayers: number, totalRows: number): Observable<RungContainer[]> {
        return of(generateRungs(totalPlayers, totalRows));
    }

}

















