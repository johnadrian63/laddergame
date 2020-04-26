import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { ConnectionModule } from "../../core/connection/connection.module";
import { LoadingModule } from "../loading/loading.module";
import { AuthenticationAdapterModule } from "./authentication-adapter/authentication-adapter.module";
import { AuthenticationAppComponent } from "./authentication-app.component";
import { AuthenticationLoginAppComponent } from "./authentication-login-app/authentication-login-app.component";
import { AuthenticationRegisterAppComponent } from "./authentication-register-app/authentication-register-app.component";
import { AuthenticationAppService } from "./authentication-app.service";
import { AuthenticationLoginAppService } from "./authentication-login-app.service";
import { AuthenticationRegisterAppService } from "./authentication-register-app.service";

@NgModule({
    imports: [
        NgbModule,
        CommonModule,
        RouterModule,
        FormsModule,
        ReactiveFormsModule,
        ConnectionModule,
        AuthenticationAdapterModule,
        LoadingModule,
    ],
    declarations: [
        AuthenticationAppComponent,
        AuthenticationLoginAppComponent,
        AuthenticationRegisterAppComponent,
    ],
    exports: [
        AuthenticationAppComponent,
        AuthenticationLoginAppComponent,
        AuthenticationRegisterAppComponent,
    ],
    providers: [
        AuthenticationAppService,
        AuthenticationLoginAppService,
        AuthenticationRegisterAppService
    ]
})
export class AuthenticationAppModule {}
