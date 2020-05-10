import * as _ from "lodash";
import { Component, ElementRef, ViewChild } from "@angular/core";
import {Router } from "@angular/router";
import { IdentityService } from "../../model/site/identity.service";

@Component({
    selector: "app-authentication-view",
    templateUrl: "./authentication-view.component.html",
    styleUrls: [
        "./authentication-view.component.scss"
    ]
})
export class AuthenticationViewComponent {
    constructor(private router: Router,
                private identityService: IdentityService) {
    }

    onAuthenticate(authenticated: boolean): void {
        console.log("DEDEDE", authenticated);
        if (!authenticated) {
            return;
        }
        this.identityService.deleteCache();
        this.identityService.initialize()
            .subscribe(() => {
                this.router.navigate(["/dashboard"]);
            });
    }
}
