import * as _ from "lodash";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { Injectable } from "@angular/core";
import { AuthenticationInterface } from "./authentication-interface";
import { AuthenticationRequest } from "./authentication-request";
import { CookieService } from "ngx-cookie-service";
import { AuthenticationResponse, AuthenticationLoginResponse } from "./authentication-response";
import { ConnectionFactoryService } from "../../../core/connection/connection-factory.service";
import { EmailAuthenticationService } from "./email-authentication.service";
import { GoogleAuthenticationService } from "./google-authentication.service";
import { FacebookAuthenticationService } from "./facebook-authentication.service";

@Injectable()
export class AuthenticationAdapterService {
    static readonly TYPE_EMAIL = "email";
    static readonly TYPE_GOOGLE = "google";
    static readonly TYPE_FACEBOOK = "facebook";
    constructor(private emailAuthenticationService: EmailAuthenticationService,
                private googleAuthenticationService: GoogleAuthenticationService,
                private facebookAuthenticationService: FacebookAuthenticationService,
                private cookieService: CookieService) {
    }

    getAdapter(type: string): AuthenticationInterface {
        switch(type) {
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

    login(type: string, requestParams?: AuthenticationRequest): Observable<AuthenticationLoginResponse> {
        return this.getAdapter(type)
            .login(requestParams)
            .pipe(map((response: AuthenticationLoginResponse) => {
                this.cookieService.set(ConnectionFactoryService.ACCESS_TOKEN_KEY, _.get(response, ConnectionFactoryService.ACCESS_TOKEN_KEY));
                return response;
            }));
    }

    register(type: string, requestParams?: AuthenticationRequest): Observable<AuthenticationResponse> {
        return this.getAdapter(type)
            .register(requestParams);
    }
}
