import { 
  Component, 
  ElementRef, 
  ViewChild, 
  Input, 
  Output, 
  EventEmitter, 
  OnInit,
  OnDestroy,
} from "@angular/core";
import { AuthenticationAppService } from "./authentication-app.service";
import { IdentityAccountModelService } from "../../model/identity/identity-account-model.service";
import { IdentityService } from "../../model/site/identity.service";

@Component({
  selector: "app-authentication-app",
  templateUrl: "./authentication-app.component.html",
  styleUrls: [
    "./authentication-app.component.scss"
  ]
})
export class AuthenticationAppComponent implements OnInit, OnDestroy {
    @Input() authType: string;
    @Input() showCallToAction: boolean = true;
    @Output() onAuthenticate: EventEmitter<boolean> = new EventEmitter<boolean>();
    constructor(private authenticationAppService: AuthenticationAppService,
                private identityService: IdentityService) {

    }

    ngOnInit() {
        this.setDefaultAuthType();
    }

    ngOnDestroy() {
        this.authenticationAppService.setAuthTypeLogin();
    }

    private setDefaultAuthType(): void {
        if (!this.getAuthType()) {
            return;
        }

        this.authenticationAppService.setAuthType(this.getAuthType());
    }

    private getAuthType(): string {
        return this.authType;
    }

    isAuthTypeLogin(): boolean {
        return this.authenticationAppService.isAuthTypeLogin();
    }

    isAuthTypeRegister(): boolean {
        return this.authenticationAppService.isAuthTypeRegister();
    }

    authenticate(authenticated: boolean): void {
        this.onAuthenticate.emit(authenticated);
        if (authenticated) {
            this.identityService.initialize();
        }
    }

    shouldShowCallToAction(): boolean {
        return this.showCallToAction;
    }
}
