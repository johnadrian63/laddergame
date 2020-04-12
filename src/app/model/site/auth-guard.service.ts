import { Injectable } from "@angular/core";
import { Router, CanActivate } from "@angular/router";
import { Observable, of, throwError } from "rxjs";
import { map, catchError } from "rxjs/operators";
import { IdentityService } from "./identity.service";
import { IdentityAccount } from "../../model/types/identity-account";

@Injectable({
    providedIn: "root"
})
export class AuthGuardService implements CanActivate {
    constructor(private identityService: IdentityService, 
                private router: Router) {
    }

    canActivate(): Observable<boolean> {
        return this.identityService.getAccount()
            .pipe(
                map(() => {
                    const hasIdentity = this.identityService.hasIdentity();
                    if (!hasIdentity) {
                        this.router.navigate(["/welcome"]);
                        return false;
                    }
                    return hasIdentity;
                })
            );
    }
}