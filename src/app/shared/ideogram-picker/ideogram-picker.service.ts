import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, of, from, throwError } from "rxjs";
import { map, finalize, catchError } from "rxjs/operators";
import { INTERNAL_SERVER_ERROR } from "http-status-codes";
import { ContentIdeogramModelService } from "../../model/content/content-ideogram-model.service";
import { Ideogram } from "../../model/types/ideogram";

@Injectable()
export class IdeogramPickerService {
    private currentList: Ideogram[];
    private initialized: boolean = false;
    private error: string;
    static readonly ERROR_EMPTY = "ERROR_EMPTY";
    static readonly ERROR_UNAVAILABLE = "ERROR_UNAVAILABLE";
    private loadingDelete: boolean = false;
    constructor(private contentIdeogramModelService: ContentIdeogramModelService) {
        this.initialize();
    }

    private initialize(): void {
        this.getList()
            .subscribe((currentList: Ideogram[]) => {
                this.currentList = currentList;
            });
    }

    getList(): Observable<Ideogram[]> {
        this.error = undefined;
        return this.contentIdeogramModelService.getList({})
            .pipe(
                catchError((error: HttpErrorResponse) => {
                    this.currentList = undefined;
                    this.setError(error);
                    return throwError(error);
                }),
                map((currentList: Ideogram[]) => {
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

    getCurrentList(): Ideogram[] {
        return this.currentList;
    }
    
    isErrorEmpty(): boolean {
        return this.error ==  IdeogramPickerService.ERROR_EMPTY;
    }

    isErrorUnvailable(): boolean {
        return this.error ==  IdeogramPickerService.ERROR_UNAVAILABLE;
    }

    setError(error: HttpErrorResponse): void {
        if (_.get(error, "status") < INTERNAL_SERVER_ERROR) {
            this.error = IdeogramPickerService.ERROR_EMPTY;
            return;
        }

        this.error = IdeogramPickerService.ERROR_UNAVAILABLE;
    }
}

