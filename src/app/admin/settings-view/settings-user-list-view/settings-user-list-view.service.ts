import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, from, throwError } from "rxjs";
import { 
    map, 
    catchError, 
    finalize
 } from "rxjs/operators";
import { 
    IdentityAccountModelService, 
    GetAccountList 
} from "../../../model/identity/identity-account-model.service";
import { Account } from "../../../model/types/account";
import { ErrorList } from "../../../model/types/error-list";
@Injectable()
export class SettingsUserListViewService {
    private loadingGet: boolean = true;
    private currentList: Account[];

    private errorGet: ErrorList[];
    constructor(private identityAccountModelService: IdentityAccountModelService) {
    }

    initialize(params: GetAccountList): Observable<Account[]> {
        this.setLoadingGet(true);
        return this.identityAccountModelService.getAccountList(params)
            .pipe(
                finalize(() => {
                    this.setLoadingGet(false);
                }),
                catchError((errorList: ErrorList[]) => {
                    this.errorGet = errorList;
                    return throwError(errorList);
                }),
                map((accountList) => {
                    this.currentList = accountList;
                    return accountList;
                })
            );
    }

    getList(): Account[] {
        return this.currentList;
    }
 
    setLoadingGet(loading: boolean): void {
        this.loadingGet = loading;
    }

    isLoadingGet(): boolean {
        return this.loadingGet;
    }

    getErrorGet(): ErrorList[] {
        return this.errorGet;
    }
}

















