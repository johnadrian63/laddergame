import { BrowserModule } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { HttpClientModule } from "@angular/common/http";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { AppComponent } from "./app.component";
import { AppRouteModule } from "./app-route.module";
import { HeaderNavigationViewModule } from "./header-navigation-view/header-navigation-view.module";
import { LoadingModule } from "../shared/loading/loading.module";
import { AppService } from "./app.service";
@NgModule({
    declarations: [
        AppComponent
    ],
    imports: [
        BrowserModule,
        RouterModule,
        HttpClientModule,
        NgbModule,
        AppRouteModule,
        HeaderNavigationViewModule,
        LoadingModule,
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
