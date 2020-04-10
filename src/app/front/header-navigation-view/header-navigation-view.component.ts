import { Component, ElementRef, ViewChild, OnInit } from "@angular/core";
import { NgbModal, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { IdentityService } from "../../model/site/identity.service";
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
                private identityService: IdentityService) {
    }

    ngOnInit() {
        this.initialize();
    }

    private initialize(): void {
        this.identityService.initialize();
    }

    hasIdentity(): boolean {
        return this.identityService.hasIdentity();
    }

    isInitialized(): boolean {
        return this.identityService.isInitialized();
    }

    getFirstName(): string {
        return this.identityService.getFirstName();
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

    logout(): void {
        this.identityService
            .logout()
            .subscribe((response) => {
                console.log("Logout success", response);
            });
    }

    onAuthenticate(authenticated: boolean): void {
        console.log("AUTHENTICATED", authenticated);
        if (!authenticated) {
            return;
        }
        this.modalService.dismissAll();
    }
}


