import { get } from "lodash-es";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, of, from, throwError } from "rxjs";
import { map, finalize, catchError } from "rxjs/operators";
import { INTERNAL_SERVER_ERROR } from "http-status-codes";
import { ContentIdeogramModelService } from "../../model/content/content-ideogram-model.service";
import { Ideogram } from "../../model/types/ideogram";

const IDEOGRAM_LIST = [
    {
        ideogramId: 1,
        character: "😀",
    },
    {
        ideogramId: 2,
        character: "😁",
    },
    {
        ideogramId: 3,
        character: "😂",
    },
    {
        ideogramId: 4,
        character: "🤣",
    },
    {
        ideogramId: 5,
        character: "😃",
    },
    {
        ideogramId: 6,
        character: "😄",
    },
    {
        ideogramId: 7,
        character: "😅",
    },
    {
        ideogramId: 8,
        character: "😆",
    },
    {
        ideogramId: 9,
        character: "😉",
    },
    {
        ideogramId: 10,
        character: "😊",
    },
    {
        ideogramId: 11,
        character: "😋",
    },
    {
        ideogramId: 12,
        character: "😎",
    },
    {
        ideogramId: 13,
        character: "😍",
    },
    {
        ideogramId: 14,
        character: "😘",
    },
    {
        ideogramId: 15,
        character: "🥰",
    },
    {
        ideogramId: 16,
        character: "😗",
    },
    {
        ideogramId: 17,
        character: "😙",
    },
    {
        ideogramId: 18,
        character: "😚",
    },
    {
        ideogramId: 19,
        character: "☺",
    },
    {
        ideogramId: 20,
        character: "🙂",
    },
    {
        ideogramId: 21,
        character: "🤗",
    },
    {
        ideogramId: 22,
        character: "🤩",
    },
    {
        ideogramId: 23,
        character: "🤔",
    },
    {
        ideogramId: 24,
        character: "🤨",
    },
    {
        ideogramId: 25,
        character: "😐",
    },
    {
        ideogramId: 26,
        character: "😑",
    },
    {
        ideogramId: 27,
        character: "😶",
    },
    {
        ideogramId: 28,
        character: "🙄",
    },
];

@Injectable()
export class IdeogramPickerService {
    private currentList: Ideogram[];
    private initialized: boolean = false;
    private error: string;
    static readonly ERROR_EMPTY = "ERROR_EMPTY";
    static readonly ERROR_UNAVAILABLE = "ERROR_UNAVAILABLE";
    private loadingDelete: boolean = false;
    constructor(
        private contentIdeogramModelService: ContentIdeogramModelService
    ) {
        this.initialize();
    }

    private initialize(): void {
        this.getList().subscribe((currentList: Ideogram[]) => {
            this.currentList = currentList;
        });
    }

    getList(): Observable<Ideogram[]> {
        this.error = undefined;
        // return this.contentIdeogramModelService.getList({})
        return of(IDEOGRAM_LIST).pipe(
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
        return this.error == IdeogramPickerService.ERROR_EMPTY;
    }

    isErrorUnvailable(): boolean {
        return this.error == IdeogramPickerService.ERROR_UNAVAILABLE;
    }

    setError(error: HttpErrorResponse): void {
        if (get(error, "status") < INTERNAL_SERVER_ERROR) {
            this.error = IdeogramPickerService.ERROR_EMPTY;
            return;
        }

        this.error = IdeogramPickerService.ERROR_UNAVAILABLE;
    }
}
