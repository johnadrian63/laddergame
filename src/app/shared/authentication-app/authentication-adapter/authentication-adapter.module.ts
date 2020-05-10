import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { AuthenticationAdapterService } from "./authentication-adapter.service";
import { EmailAuthenticationService } from "./email-authentication.service";
import { GoogleAuthenticationService } from "./google-authentication.service";
import { FacebookAuthenticationService } from "./facebook-authentication.service";
@NgModule({
    imports: [
        CommonModule,
        RouterModule
    ],
    providers: [
        AuthenticationAdapterService,
        EmailAuthenticationService,
        GoogleAuthenticationService,
        FacebookAuthenticationService,
    ]
})
export class AuthenticationAdapterModule {}
