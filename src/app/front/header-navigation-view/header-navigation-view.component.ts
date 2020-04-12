import { Component, ElementRef, ViewChild, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { NgbModal, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { ContentRungModelService } from "../../model/content/content-rung-model.service";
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
                private identityService: IdentityService,
                private contentRungModelService: ContentRungModelService,
                private router: Router) {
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
        this.identityService.deleteCache();
        this.contentRungModelService.deleteCache();
        if (!authenticated) {
            return;
        }

        this.router.navigate(["/play/list"]);
        this.modalService.dismissAll();
    }
}


