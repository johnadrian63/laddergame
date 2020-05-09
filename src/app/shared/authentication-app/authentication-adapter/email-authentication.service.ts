import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { ConnectionFactoryService } from "../../../core/connection/connection-factory.service";
import { AuthenticationInterface } from "./authentication-interface";
import { IdentityAccountModelService, PostAccount, PostAccountLogin } from "../../../model/identity/identity-account-model.service";
import { Account, AccountLogin } from "../../../model/types/account";

@Injectable()
export class EmailAuthenticationService implements AuthenticationInterface {
    constructor(private identityAccountModelService: IdentityAccountModelService) {
    }

    login(requestData: PostAccountLogin): Observable<AccountLogin> {
        return this.identityAccountModelService.postAccountLogin(requestData)
    }

    register(requestData: PostAccount): Observable<Account> {
        return this.identityAccountModelService.postAccount(requestData);
    }
}
