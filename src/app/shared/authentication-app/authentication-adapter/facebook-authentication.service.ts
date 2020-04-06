import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { ConnectionFactoryService } from "../../../core/connection/connection-factory.service";
import { AuthenticationInterface } from "./authentication-interface";
import { AuthenticationResponse, AuthenticationLoginResponse } from "./authentication-response";
import { AuthenticationRequest } from "./authentication-request";

@Injectable()
export class FacebookAuthenticationService implements AuthenticationInterface {
    constructor() {
    }

    login(requestData?: AuthenticationRequest): Observable<AuthenticationLoginResponse> {
        return of(undefined);
    }

    register(requestData?: AuthenticationRequest): Observable<AuthenticationResponse> {
        return of(undefined);
    }
}
