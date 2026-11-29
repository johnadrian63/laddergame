import { BrowserModule } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { HttpClientModule } from "@angular/common/http";
import { AppComponent } from "./app.component";
import { AppRouteModule } from "./app-route.module";
import { HeaderNavigationViewModule } from "./header-navigation-view/header-navigation-view.module";
import { LoadingModule } from "../shared/loading/loading.module";
import { AppService } from "./app.service";
@NgModule({
    imports: [
        BrowserModule,
        RouterModule,
        NgbModule,
        HttpClientModule,
        AppRouteModule,
        HeaderNavigationViewModule,
        LoadingModule,
    ],
    declarations: [
        AppComponent
    ],
    exports: [
        BrowserModule
    ],
    providers: [
        AppService
    ],
    bootstrap: [
        AppComponent
    ]
})
export class AppModule {}
