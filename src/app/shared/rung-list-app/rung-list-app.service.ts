import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, from } from "rxjs";
import { map } from "rxjs/operators";
import { ContentRungModelService } from "../../model/content/content-rung-model.service";
import { Rung } from "../../model/types/rung";

@Injectable()
export class RungListAppService {
    private currentList: Rung[] = [];
    constructor(private contentRungModelService: ContentRungModelService) {
    }

    getList(accountId: number): Observable<Rung[]> {
        return this.contentRungModelService.getList(23)
            .pipe(map((currentList: Rung[]) => {
                this.currentList = currentList;
                return currentList;
            }));
    }

    getCurrentList(): Rung[] {
        return this.currentList;
    }
}

















