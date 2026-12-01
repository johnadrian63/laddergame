import { Component } from "@angular/core";
import { Router } from "@angular/router";

@Component({
    selector: "app-demo-view",
    templateUrl: "./demo-view.component.html",
    styleUrls: ["./demo-view.component.scss"],
})
export class DemoViewComponent {
    played: boolean = false;

    constructor(private router: Router) { }

    isPlayed(): boolean {
        return this.played;
    }

    onSaved(): void {
        this.router.navigate(["/play/start"]);
    }
}
