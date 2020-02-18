import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, from } from "rxjs";
import { timeout } from "rxjs/operators";
import { RungCell, generateRungs } from './rung-util';
import { RungGeneratorStateService } from './rung-generator.state.service';
@Injectable()
export class RungGeneratorService {
    private currentColumn = 0;
    private currentRow = 0;
    constructor(private rungGeneratorStateService: RungGeneratorStateService) {
    }

    generateRungs(totalPlayers: number, totalRows: number): Observable<RungCell[][]> {
        return of(generateRungs(totalPlayers, totalRows));
    }

}













