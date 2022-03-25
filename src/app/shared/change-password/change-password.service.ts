import { isUndefined } from "lodash-es";
import { Injectable } from "@angular/core";
import { Observable, of, from, throwError } from "rxjs";
import { map, finalize, catchError } from "rxjs/operators";
import {
    IdentityAccountModelService,
    PutChangePassword,
} from "../../model/identity/identity-account-model.service";
import { ErrorList } from "../../model/types/error-list";
import { HttpErrorResponseState } from "../../core/handler/http-error-response-state";

@Injectable()
export class ChangePasswordService {
    private loading: boolean = false;
    private errorList: ErrorList[];
    private httpErrorResponseState: HttpErrorResponseState;
    constructor(
        private identityAccountModelService: IdentityAccountModelService
    ) {}

    setLoading(loading: boolean): void {
        this.loading = loading;
    }

    isLoading(): boolean {
        return this.loading;
    }

    setErrors(errors: ErrorList[]): void {
        this.errorList = errors;
    }

    save(accountId: number, params: PutChangePassword): Observable<any> {
        this.setLoading(true);
        this.httpErrorResponseState = undefined;
        return this.identityAccountModelService
            .putChangePassword(accountId, params)
            .pipe(
                finalize(() => {
                    this.setLoading(false);
                }),
                catchError((errors) => {
                    this.httpErrorResponseState = new HttpErrorResponseState(
                        errors
                    );
                    this.setErrors(errors);
                    return throwError(errors);
                }),
                map((account) => {
                    return account;
                })
            );
    }

    hasError(): boolean {
        return !isUndefined(this.httpErrorResponseState);
    }

    getError(): HttpErrorResponseState {
        return this.httpErrorResponseState;
    }
}
