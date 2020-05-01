import * as _ from "lodash";
import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, Router, CanActivate } from "@angular/router";
import { Observable, of, throwError } from "rxjs";
import { map, flatMap, catchError } from "rxjs/operators";
import { ContentRungModelService } from "../../model/content/content-rung-model.service";
import { IdentityService } from "../../model/site/identity.service";
import { Rung } from "../../model/types/rung";
import { STATUS_TRUE } from "../../model/types/flag";

@Injectable({
    providedIn: "root"
})
export class CanPlayGuardService implements CanActivate {
    constructor(private contentRungModelService: ContentRungModelService,
                private identityService: IdentityService,
                private router: Router) {
            
    }

    canActivate(route: ActivatedRouteSnapshot): Observable<boolean> {
        const hashKey = route.paramMap.get("hashKey");
        return this.contentRungModelService.getByHashKey(hashKey)
            .pipe(
                map((rung: Rung) => {
                    if (_.get(rung, "started") != STATUS_TRUE && !this.identityService.hasIdentity()) {
                        this.router.navigate(["/about"])
                        return false;
                    }
                    return true;
                })
            );
    }
}