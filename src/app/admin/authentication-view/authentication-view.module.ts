import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { AuthenticationViewRouteModule } from "./authentication-view-route.module";
import { AuthenticationViewComponent } from "./authentication-view.component";
import { AuthenticationViewService } from "./authentication-view.service";
import { AuthenticationAppModule } from "../../shared/authentication-app/authentication-app.module";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        AuthenticationViewRouteModule,
        AuthenticationAppModule
    ],
    declarations: [
        AuthenticationViewComponent
    ],
    exports: [
        AuthenticationViewComponent
    ],
    providers: [
        AuthenticationViewService
    ]
})
export class AuthenticationViewModule {}
