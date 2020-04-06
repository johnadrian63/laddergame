import { AuthenticationAppService } from '../authentication-app.service';
import { ConnectionFactoryService } from '../../../core/connection/connection-factory.service';
import { Component, ElementRef, ViewChild } from "@angular/core";

@Component({
    selector: "app-authentication-login-app",
    templateUrl: "./authentication-login-app.component.html",
    styleUrls: [
        "../authentication-app.component.scss",
        "./authentication-login-app.component.scss"
    ]
})
export class AuthenticationLoginAppComponent {
    constructor(private authenticationAppService: AuthenticationAppService) {
    }

    gotoRegister(): void {
        this.authenticationAppService.setAuthTypeRegister();
    }
}
