import { Component, ElementRef, ViewChild } from "@angular/core";
import { Router } from "@angular/router";
import { IdentityService } from "../../model/site/identity.service";
@Component({
    selector: "app-header-navigation-view",
    templateUrl: "./header-navigation-view.component.html",
    styleUrls: [
        "./header-navigation-view.component.scss"
    ]
})
export class HeaderNavigationViewComponent {
    constructor(private router: Router, 
                private identityService: IdentityService) {
    }

    hasIdentity(): boolean {
        return this.identityService.hasIdentity();
    }

    getFirstName(): string {
        return this.identityService.getFirstName();
    }

    logout(): void {
        this.identityService.deleteCache();
        this.identityService
            .logout()
            .subscribe((response) => {
                console.log("Logout success", response);
                this.router.navigate(["/login"]);
            });
    }

}







