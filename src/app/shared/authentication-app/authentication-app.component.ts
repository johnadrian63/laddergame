import { 
  Component, 
  ElementRef, 
  ViewChild, 
  Output, 
  EventEmitter, 
  OnDestroy 
} from "@angular/core";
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
    @Output() onAuthenticate: EventEmitter<boolean> = new EventEmitter<boolean>();
    constructor(private authenticationAppService: AuthenticationAppService) {

    }

    isAuthTypeLogin(): boolean {
        return this.authenticationAppService.isAuthTypeLogin();
    }

    isAuthTypeRegister(): boolean {
        return this.authenticationAppService.isAuthTypeRegister();
    }

    authenticate(authenticated: boolean): void {
        this.onAuthenticate.emit(authenticated);
    }

    ngOnDestroy() {
        this.authenticationAppService.setAuthTypeLogin();
    }
}
