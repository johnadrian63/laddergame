import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { ConnectionFactoryService } from "../../../core/connection/connection-factory.service";
import { AuthenticationInterface } from "./authentication-interface";
import { AuthenticationResponse, AuthenticationLoginResponse } from "./authentication-response";
import { AuthenticationRequest } from "./authentication-request";

@Injectable()
export class EmailAuthenticationService implements AuthenticationInterface {
    constructor(private ConnectionFactoryService: ConnectionFactoryService) {
    }

    login(requestData?: AuthenticationRequest): Observable<AuthenticationLoginResponse> {
        return this.ConnectionFactoryService
            .service("identity")
            .setPath("account/login")
            .post(undefined, requestData);
    }

    register(requestData?: AuthenticationRequest): Observable<AuthenticationResponse> {
        return this.ConnectionFactoryService
            .service("identity")
            .setPath("account/register")
            .post(undefined, requestData);
    }
}
