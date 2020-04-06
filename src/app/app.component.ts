import { Component } from "@angular/core";
import {
    ActivatedRoute,
    Router,
    NavigationStart,
    NavigationEnd,
    RouterEvent
} from "@angular/router";
import { AppService } from "./app.service";
@Component({
    selector: "app-root",
    templateUrl: "./app.component.html",
    styleUrls: [
        "./app.component.scss"
    ]
})
export class AppComponent {
    private loading: boolean = false;
    constructor(private route: ActivatedRoute,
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
                    this.appService.setLoading(false);
                    console.log("END NAVIGATION");
                }
            });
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

}
