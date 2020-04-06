import { BrowserModule } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { AppComponent } from "./app.component";
import { AppRouteModule } from "./app-route.module";
import { HeaderNavigationViewModule } from "./front/header-navigation-view/header-navigation-view.module";
import { AppService } from "./app.service";

@NgModule({
    declarations: [
        AppComponent
    ],
    imports: [
        BrowserModule,
        RouterModule,
        AppRouteModule,
        HeaderNavigationViewModule,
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
