import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { Observable, of, from } from "rxjs";
import { map, finalize } from "rxjs/operators";
import { Account } from "../../../model/types/account";
import { IdentityService } from "../../../model/site/identity.service";

@Injectable()
export class AccountDetailViewService {
    private edit: boolean = false;
    private loading: boolean = false;

    constructor(private identityService: IdentityService) {
    }

    intialize(): void {
        this.setLoading(true);
        this.identityService.initialize()
        .pipe(
            finalize(() => {
                this.setLoading(false);
            })
        )
        .subscribe(() => {
        });
    }

    getIdentity(): Account {
        return this.identityService.getIdentity();
    }

    setEdit(edit: boolean): void {
        this.edit = edit;
    }

    isEdit(): boolean {
        return this.edit;
    }

    setLoading(loading: boolean): void {
        this.loading = loading;
    }
    
    isLoading(): boolean {
        return this.loading;
    }

    save(): Observable<Account> {
        this.setLoading(true);
        return of(undefined);
    }

    reset(): void {
        this.setEdit(false);
        this.setLoading(false);
    }
}

















