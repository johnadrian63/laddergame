import * as _ from "lodash";
import * as moment from "moment";
import { Component, ElementRef, ViewChild, Input, OnInit, OnDestroy } from "@angular/core";
import { AccountListViewService } from "./account-list-view.service";
import { Account } from "../../../model/types/account";
import { STATUS_TRUE } from "../../../model/types/flag";
import { NgbModal, NgbModalRef, NgbModalOptions, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";

@Component({
    selector: "app-account-list-view",
    templateUrl: "./account-list-view.component.html",
    styleUrls: [
        "./account-list-view.component.scss"
    ]
})
export class AccountListViewComponent implements OnInit, OnDestroy {
    @ViewChild("newUserContent", {static: false}) newUserContent: NgbModal;
    @Input() showHeading: boolean = true;
    @Input() showFilter: boolean = true;
    constructor(private modalService: NgbModal,
                private accountListViewService: AccountListViewService) {
    }

    ngOnInit() {
        this.initialize();
    }

    ngOnDestroy() {

    }

    private initialize(): void {
        this.accountListViewService.initialize({})
            .subscribe(() => {

            });
    }

    getList(): Account[] {
        return this.accountListViewService.getList();
    }


    getDateRegistered(account: Account): string {
        return moment(account.dateCreated).format("YYYY/MM/DD hh:mm:ss");
    }

    shouldShowHeading(): boolean {
        return this.showHeading;
    }

    shouldShowFilter(): boolean {
        return this.showFilter;
    }
    
    openNewUser(): void {
        this.modalService.open(this.newUserContent);
    }
}
