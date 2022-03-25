import { get } from "lodash-es";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { Injectable } from "@angular/core";
import { AuthenticationInterface } from "./authentication-interface";
import { CookieService } from "ngx-cookie-service";
import { Account, AccountLogin } from "../../../model/types/account";
import { ConnectionFactoryService } from "../../../core/connection/connection-factory.service";
import {
    PostAccount,
    PostAccountLogin,
} from "../../../model/identity/identity-account-model.service";
import { EmailAuthenticationService } from "./email-authentication.service";
import { GoogleAuthenticationService } from "./google-authentication.service";
import { FacebookAuthenticationService } from "./facebook-authentication.service";

@Injectable()
export class AuthenticationAdapterService {
    static readonly TYPE_EMAIL = "email";
    static readonly TYPE_GOOGLE = "google";
    static readonly TYPE_FACEBOOK = "facebook";
    constructor(
        private emailAuthenticationService: EmailAuthenticationService,
        private googleAuthenticationService: GoogleAuthenticationService,
        private facebookAuthenticationService: FacebookAuthenticationService,
        private cookieService: CookieService
    ) {}

    getAdapter(type: string): AuthenticationInterface {
        switch (type) {
            case AuthenticationAdapterService.TYPE_EMAIL:
                return this.emailAuthenticationService;
            case AuthenticationAdapterService.TYPE_GOOGLE:
                return this.googleAuthenticationService;
            case AuthenticationAdapterService.TYPE_FACEBOOK:
                return this.facebookAuthenticationService;
            default:
                return this.emailAuthenticationService;
        }
    }

    login(
        type: string,
        requestParams?: PostAccountLogin
    ): Observable<AccountLogin> {
        return this.getAdapter(type)
            .login(requestParams)
            .pipe(
                map((response: AccountLogin) => {
                    this.cookieService.set(
                        ConnectionFactoryService.ACCESS_TOKEN_KEY,
                        get(response, ConnectionFactoryService.ACCESS_TOKEN_KEY)
                    );
                    return response;
                })
            );
    }

    register(type: string, requestParams?: PostAccount): Observable<Account> {
        return this.getAdapter(type).register(requestParams);
    }
}
