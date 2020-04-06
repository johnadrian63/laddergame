import { Component, ElementRef, ViewChild, OnInit } from "@angular/core";
import { NgbModal, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { IdentityAccountModelService } from "../../model/identity/identity-account-model.service";
import { IdentityAccount } from "../../model/types/identity-account";
@Component({
    selector: "app-header-navigation-view",
    templateUrl: "./header-navigation-view.component.html",
    styleUrls: [
        "./header-navigation-view.component.scss"
    ]
})
export class HeaderNavigationViewComponent implements OnInit {
    @ViewChild("authenticationAppContent", {static: false}) authenticationAppContent: NgbModal;
    private navCanvasOpen: boolean = false;
    constructor(private modalService: NgbModal,
                private identityAccountModelService: IdentityAccountModelService) {
    }

    ngOnInit() {
        this.initialize();
    }

    private initialize(): void {
        this.identityAccountModelService.getAccount(123)
            .subscribe((account: IdentityAccount) => {
                console.log("ACCOUNT INFO: ", account);
            });
    }

    toggle(): void {
        this.navCanvasOpen = !this.navCanvasOpen;
    }

    isNavCanvasOpen(): boolean {
        return this.navCanvasOpen;
    }

    openAuthenticationApp(): void {
        this.modalService.open(this.authenticationAppContent);
    }

}


