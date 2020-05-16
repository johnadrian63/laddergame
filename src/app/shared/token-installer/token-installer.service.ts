import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable, of, from, throwError } from "rxjs";
import { 
    finalize, 
    map, 
    flatMap,
    catchError
} from "rxjs/operators";
import { 
    ContentPurchaseAccessCodeModelService, 
    PostPurchaseAccessCode 
} from "../../model/content/content-purchase-access-code-model.service";
import { HttpErrorResponseState } from "../../core/handler/http-error-response-state";

@Injectable()
export class TokenInstallerService {
    private installing: boolean = false;
    private error: HttpErrorResponseState;
    constructor(private contentPurchaseAccessCodeModelService: ContentPurchaseAccessCodeModelService) {
    }

    reset(): void {
        this.installing = false;
        this.error = undefined;
    }

    setInstalling(installing: boolean): void {
        this.installing = installing;
    }

    isInstalling(): boolean {
        return this.installing;
    }

    setError(error: HttpErrorResponse): void {
        this.error = new HttpErrorResponseState(error);
    }

    getError(): HttpErrorResponseState {
        return this.error;
    }

    hasError(): boolean {
        return !_.isUndefined(this.error);
    }

    purchaseAccessCode(params: PostPurchaseAccessCode): Observable<any> {
        this.setInstalling(true);
        this.error = undefined;
        return this.contentPurchaseAccessCodeModelService
            .purchaseAccessCode(params)
            .pipe(
                catchError((error) => {
                    this.setError(error);
                    return throwError(error);
                }),
                finalize(() => {
                    this.setInstalling(false);
                })
            );
    }
}

















