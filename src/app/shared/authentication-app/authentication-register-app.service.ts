import { Injectable } from "@angular/core";
import { AuthenticationInterface } from "./authentication-interface";
import { Observable, of } from "rxjs";
@Injectable()
export class AuthenticationRegisterAppService {
    constructor() {
    }

    postAuthenticate(param: object): Observable<any> {
        return of(undefined);
    }

}
