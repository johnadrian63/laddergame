import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { SiteModule } from "../../model/site/site.module";
import { AuthenticationAppModule } from "../../shared/authentication-app/authentication-app.module";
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
        SiteModule,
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
