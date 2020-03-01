import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { AuthenticationAppRouteModule } from "./authentication-app-route.module";
import { AuthenticationAppComponent } from "./authentication-app.component";
import { AuthenticationAppService } from "./authentication-app.service";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        AuthenticationAppRouteModule
    ],
    declarations: [
        AuthenticationAppComponent
    ],
    exports: [
        AuthenticationAppComponent
    ],
    providers: [
        AuthenticationAppService
    ]
})
export class AuthenticationAppModule {}
