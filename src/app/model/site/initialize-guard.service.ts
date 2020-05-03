import { Injectable } from "@angular/core";
import { Router, CanActivate } from "@angular/router";
import { Observable, of, throwError } from "rxjs";
import { map, catchError } from "rxjs/operators";
import { IdentityService } from "./identity.service";
import { IdentityAccount } from "../../model/types/identity-account";

@Injectable({
    providedIn: "root"
})
export class InitializeGuardService implements CanActivate {
    constructor(private identityService: IdentityService, 
                private router: Router) {
    }

    canActivate(): Observable<boolean> {
        console.log("initializing guard.");
        return this.identityService.initialize()
            .pipe(
                map(() => {
                    return true;
                })
            );
    }
}