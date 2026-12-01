import { BrowserModule } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { HttpClientModule } from "@angular/common/http";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";

import { AppComponent } from "./app.component";
import { AppRouteModule } from "./app-route.module";
import { LoadingModule } from "../shared/loading/loading.module";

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
        LoadingModule,
    ],
    exports: [
        BrowserModule
    ],
    bootstrap: [
        AppComponent
    ]
})
export class AppModule { }
