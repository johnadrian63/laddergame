import { Component, ElementRef, ViewChild, OnInit } from "@angular/core";
import { RungListAppService } from "./rung-list-app.service";
import { Rung } from "../../model/types/rung";

@Component({
    selector: "app-rung-list-app",
    templateUrl: "./rung-list-app.component.html",
    styleUrls: [
        "./rung-list-app.component.scss"
    ]
})
export class RungListAppComponent {
    constructor(private rungListAppService: RungListAppService) {
    }

    ngOnInit() {
        this.initialize();
    }

    private initialize(): void {
        this.rungListAppService.getList(1)
          .subscribe();
    }

    getCurrentList(): Rung[] {
        return this.rungListAppService.getCurrentList();
    }
}
