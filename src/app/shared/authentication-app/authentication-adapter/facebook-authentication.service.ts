import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { ConnectionFactoryService } from "../../../core/connection/connection-factory.service";
import { AuthenticationInterface } from "./authentication-interface";
import { IdentityAccountModelService, PostAccount, PostAccountLogin } from "../../../model/identity/identity-account-model.service";
import { Account, AccountLogin } from "../../../model/types/account";

@Injectable()
export class FacebookAuthenticationService implements AuthenticationInterface {
    constructor() {
    }

    login(requestData?: PostAccountLogin): Observable<AccountLogin> {
        return of(undefined);
    }

    register(requestData?: PostAccount): Observable<Account> {
        return of(undefined);
    }
}
