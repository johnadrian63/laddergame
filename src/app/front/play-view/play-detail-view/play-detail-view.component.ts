import { Component, ElementRef, ViewChild } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { Rung } from "../../../model/types/rung";
import { IdentityService } from "../../../model/site/identity.service";
@Component({
  selector: "app-play-detail-view",
  templateUrl: "./play-detail-view.component.html",
  styleUrls: [
    "./play-detail-view.component.scss"
  ]
})
export class PlayDetailViewComponent {
    private hashKey: string;
    constructor(private identityService: IdentityService,
                private route: ActivatedRoute,
                private router: Router) {
      this.hashKey = this.route.snapshot.paramMap.get("hashKey");
    }

    getAccountId(): number {
        return this.identityService.getAccountId();
    }

    getHashKey(): string {
        return this.hashKey;
    }
}
