import * as _ from "lodash";
import { 
    Component, 
    ElementRef, 
    ViewChild,
    OnInit,
    OnDestroy
} from "@angular/core";
import { SettingsUserListViewService } from "./settings-user-list-view.service";
import { Account } from "../../../model/types/account";
import { NgbModal, NgbModalRef, NgbModalOptions, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
@Component({
    selector: "app-settings-user-list-view",
    templateUrl: "./settings-user-list-view.component.html",
    styleUrls: [
        "./settings-user-list-view.component.scss"
    ]
})
export class SettingsUserListViewComponent implements OnInit, OnDestroy {
    @ViewChild("newUserContent", {static: false}) newUserContent: NgbModal;
    constructor(private modalService: NgbModal,
                private settingsUserListViewService: SettingsUserListViewService) {
    }

    ngOnInit() {
        this.initialize();
    }

    ngOnDestroy() {

    }

    private initialize(): void {
        this.settingsUserListViewService.initialize({})
            .subscribe(() => {

            });
    }

    getList(): Account[] {
        return this.settingsUserListViewService.getList();
    }

    openNewUser(): void {
        this.modalService.open(this.newUserContent);
    }
}
