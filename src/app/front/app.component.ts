import { Component } from "@angular/core";
import { Location } from "@angular/common";
import { Router } from "@angular/router";

import { isRoute, PLAY_START_VIEW_ROUTE, PLAY_ROOT_VIEW_ROUTE } from "./route";

@Component({
    selector: "app-root",
    templateUrl: "./app.component.html",
    styleUrls: ["./app.component.scss"],
})
export class AppComponent {
    constructor(
        private location: Location,
        private router: Router
    ) { }

    onActivate(): void {
        console.log("ON ACTIVATE");
    }

    onDeactivate(): void {
        console.log("ON DEACTIVATE");
    }

    back(): void {
        this.location.back();
    }

    isHeaderVisible(): boolean {
        return !this.isPlayStartViewRoute();
    }

    isPlayRootViewRoute(): boolean {
        return isRoute(this.router.url, PLAY_ROOT_VIEW_ROUTE);
    }

    isPlayStartViewRoute(): boolean {
        return isRoute(this.router.url, PLAY_START_VIEW_ROUTE);
    }
}
