import { Component, ElementRef, ViewChild, OnDestroy } from "@angular/core";
import { AuthenticationAppService } from "./authentication-app.service";
import { IdentityAccountModelService } from "../../model/identity/identity-account-model.service";

@Component({
  selector: "app-authentication-app",
  templateUrl: "./authentication-app.component.html",
  styleUrls: [
    "./authentication-app.component.scss"
  ]
})
export class AuthenticationAppComponent implements OnDestroy {
    constructor(private authenticationAppService: AuthenticationAppService) {

    }

    isAuthTypeLogin(): boolean {
        return this.authenticationAppService.isAuthTypeLogin();
    }

    isAuthTypeRegister(): boolean {
        return this.authenticationAppService.isAuthTypeRegister();
    }

    ngOnDestroy() {
        this.authenticationAppService.setAuthTypeLogin();
    }
}
