import * as _ from "lodash";
import { Component, ElementRef, ViewChild } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-play-view",
  templateUrl: "./play-view.component.html",
  styleUrls: [
    "./play-view.component.scss"
  ]
})
export class PlayViewComponent {
    private hashKey: string;
    constructor(private route: ActivatedRoute) {
        this.initialize();
    }

    private initialize(): void {
        this.hashKey = this.route.snapshot.paramMap.get("hashKey");
    }

    getHashKey(): string {
        return this.hashKey;
    }

}
