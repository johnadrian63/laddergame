import * as _ from "lodash";
import * as moment from "moment";
import { ActivatedRoute, Router} from "@angular/router";
import { Component, ElementRef, ViewChild, OnInit, OnDestroy } from "@angular/core";
import { Account } from "../../../model/types/account";
import { STATUS_TRUE } from "../../../model/types/flag";
@Component({
    selector: "app-account-detail-view",
    templateUrl: "./account-detail-view.component.html",
    styleUrls: [
        "./account-detail-view.component.scss"
    ]
})
export class AccountDetailViewComponent implements OnInit, OnDestroy {
    private accountId: number;
    constructor(private route: ActivatedRoute) {
    }

    ngOnInit() {
        this.initialize();
    }

    ngOnDestroy() {

    }

    private initialize(): void {
        this.accountId = _.get(this.route.snapshot.params, "accountId");
        console.log("SADASD", this.accountId);
    }

}
