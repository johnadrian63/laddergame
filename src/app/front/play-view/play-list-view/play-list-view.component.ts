import { Component, ElementRef, ViewChild } from "@angular/core";
import { Router } from "@angular/router";
import { Rung } from "../../../model/types/rung";
import { IdentityService } from "../../../model/site/identity.service";
@Component({
  selector: "app-play-list-view",
  templateUrl: "./play-list-view.component.html",
  styleUrls: [
    "./play-list-view.component.scss"
  ]
})
export class PlayListViewComponent {

    constructor(private identityService: IdentityService,
                private router: Router) {
    }

    getAccountId(): number {
        return this.identityService.getAccountId();
    }

    onNavigatePlay(rung: Rung): void {
        console.log("RUNG", rung);
        this.router.navigate([`/play/view/${rung.hashKey}`]);
    }

    onNavigateDetail(rung: Rung): void {
        console.log("RUNG", rung);
        this.router.navigate([`/play/detail/${rung.hashKey}`]);
    }
}
