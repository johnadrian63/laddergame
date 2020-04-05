import { ConnectionFactoryService } from '../../core/connection/connection-factory.service';
import { Injectable } from "@angular/core";
import { AuthenticationInterface } from "./authentication-interface";
import { Observable, of } from "rxjs";
@Injectable()
export class AuthenticationLoginAppService implements AuthenticationInterface {
    constructor(private connectionFactoryService: ConnectionFactoryService) {
    }

    test() {
    }

    postAuthenticate(param: object): Observable<any> {
        return of(undefined);
    }
}
