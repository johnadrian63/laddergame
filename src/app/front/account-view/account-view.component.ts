import { Component, ElementRef, ViewChild } from "@angular/core";
import { IdentityService } from "../../model/site/identity.service";
@Component({
    selector: "app-account-view",
    templateUrl: "./account-view.component.html",
    styleUrls: [
        "./account-view.component.scss"
    ]
})
export class AccountViewComponent {
    constructor(private identityService: IdentityService) {
        this.identityService.initialize();
        this.identityService.initialize();
        this.identityService.initialize();
        this.identityService.initialize();
        this.identityService.initialize();
        this.identityService.initialize();
        this.identityService.initialize();
        this.identityService.initialize();
        this.identityService.initialize();
    }
}
