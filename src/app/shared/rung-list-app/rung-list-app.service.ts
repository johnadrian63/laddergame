import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, from } from "rxjs";
import { map, finalize } from "rxjs/operators";
import { ContentRungModelService } from "../../model/content/content-rung-model.service";
import { Rung } from "../../model/types/rung";

@Injectable()
export class RungListAppService {
    private currentList: Rung[] = [];
    private initialized: boolean = false;
    constructor(private contentRungModelService: ContentRungModelService) {
    }

    getList(accountId: number): Observable<Rung[]> {
        return this.contentRungModelService.getRungAccountList(accountId)
            .pipe(
                map((currentList: Rung[]) => {
                    this.currentList = currentList;
                    return currentList;
                }),
                finalize(() => {
                    this.initialized = true;
                })
            );
    }

    isInitialized(): boolean {
        return this.initialized;
    }

    getCurrentList(): Rung[] {
        return this.currentList;
    }
}

















