import { Component, OnInit, AfterViewInit } from "@angular/core";
import { Location } from "@angular/common";
import {
    ActivatedRoute,
    Router,
    NavigationStart,
    NavigationEnd,
    RouterEvent
} from "@angular/router";
import { AppService } from "./app.service";
import { PLAY_VIEW_ROUTE, isRoute } from "./route";
@Component({
    selector: "app-root",
    templateUrl: "./app.component.html",
    styleUrls: [
        "./app.component.scss"
    ]
})
export class AppComponent implements OnInit, AfterViewInit {
    private loading: boolean = false;
    private  currentRoute: string;
    constructor(private location: Location,
        private route: ActivatedRoute,
        private router: Router,
        private appService: AppService) {
        this.router
            .events
            .subscribe((event: RouterEvent) => {
                if (event instanceof NavigationStart) {
                    this.appService.setLoading(true);
                    console.log("START NAVIGATION");
                }

                if (event instanceof NavigationEnd) {
                    this.currentRoute = event.url;
                    this.appService.setLoading(false);
                    console.log("END NAVIGATION");
                }
            });
    }

    ngOnInit() {
    }

    ngAfterViewInit() { 
        console.log("ASDASDSDADS ASD ASD 1", this.router.url);
    }

    open(): void {
    }

    isLoading(): boolean {
        return this.appService.isLoading();
    }

    setLoading(loading: boolean): void {
        this.loading = loading;
    }

    onActivate(): void {
        console.log("ON ACTIVATE");
    }

    onDeactivate(): void {
        console.log("ON DEACTIVATE");
    }

    back(): void {
        this.location.back();
    }

    isPlayViewRoute(): boolean {
        return isRoute(this.router.url, PLAY_VIEW_ROUTE);
    }

}
