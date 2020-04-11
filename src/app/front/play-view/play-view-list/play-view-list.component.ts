import { Component, ElementRef, ViewChild } from "@angular/core";
import { Router } from "@angular/router";
import { Rung } from "../../../model/types/rung";
import { IdentityService } from "../../../model/site/identity.service";
@Component({
  selector: "app-play-view-list",
  templateUrl: "./play-view-list.component.html",
  styleUrls: [
    "./play-view-list.component.scss"
  ]
})
export class PlayViewListComponent {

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
}
