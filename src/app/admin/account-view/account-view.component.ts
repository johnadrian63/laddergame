import * as _ from "lodash";
import * as moment from "moment";
import { Component, ElementRef, ViewChild, OnInit, OnDestroy } from "@angular/core";
import { AccountViewService } from "./account-view.service";
import { Account } from "../../model/types/account";
import { STATUS_TRUE } from "../../model/types/flag";
@Component({
    selector: "app-account-view",
    templateUrl: "./account-view.component.html",
    styleUrls: [
        "./account-view.component.scss"
    ]
})
export class AccountViewComponent implements OnInit, OnDestroy {
    constructor(private accountViewService: AccountViewService) {
    }

    ngOnInit() {
        this.initialize();
    }

    ngOnDestroy() {

    }

    private initialize(): void {

    }
}
