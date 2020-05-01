import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { AuthenticationAppModule } from "../../shared/authentication-app/authentication-app.module";
import { TokenInstallerModule } from "../../shared/token-installer/token-installer.module";
import { HeaderNavigationViewComponent } from "./header-navigation-view.component";
@NgModule({
    declarations: [
        HeaderNavigationViewComponent
    ],
    imports: [
        NgbModule,
        CommonModule,
        RouterModule,
        AuthenticationAppModule,
        TokenInstallerModule,
    ],
    exports: [
        HeaderNavigationViewComponent
    ],
    providers: [
    ],
    bootstrap: [
        HeaderNavigationViewComponent
    ]
})
export class HeaderNavigationViewModule {}
