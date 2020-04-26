import * as _ from "lodash";
import { Component, ElementRef, ViewChild, OnInit } from "@angular/core";
import { Router, ActivatedRoute, NavigationEnd, RouterEvent } from "@angular/router";
import { NgbModal, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { ContentRungModelService } from "../../model/content/content-rung-model.service";
import { IdentityService } from "../../model/site/identity.service";
import { IdentityAccount } from "../../model/types/identity-account";
import { isRoute, PLAY_VIEW_ROUTE } from "../../route";
import { AuthenticationAppService } from "../../shared/authentication-app/authentication-app.service";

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
    private authType = AuthenticationAppService.AUTH_TYPE_LOGIN;
    constructor(private modalService: NgbModal,
                private identityService: IdentityService,
                private contentRungModelService: ContentRungModelService,
                private route: ActivatedRoute,
                private router: Router) {
    }

    ngOnInit() {
        this.initialize();
        this.initializeSubscribers();
    }

    private initialize(): void {
        this.identityService.initialize();
    }

    private initializeSubscribers(): void {
        // this.router
        //     .events
        //     .subscribe((event: RouterEvent) => {
        //         if (event instanceof NavigationEnd) {
        //             this.currentRoute = event.url;
        //         }
        //     });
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

    navigateToPlayList(): void {
        if (this.identityService.isAnonymous()) {
            this.openRegister();
            return;
        }
        this.router.navigate(["/play/list"]);        
    }

    navigateToPurchase(): void {
        if (this.identityService.isAnonymous()) { 
            this.openRegister();
            return;
        }

        this.router.navigate(["/purchase"]);
    }

    setAuthType(authType: string): void {
        this.authType = authType;
    }

    getAuthType(): string {
        return this.authType;
    }

    openLogin(): void {
        this.setAuthType(AuthenticationAppService.AUTH_TYPE_LOGIN);
        this.openAuthenticationApp();
    }

    openRegister(): void {
        this.setAuthType(AuthenticationAppService.AUTH_TYPE_REGISTER);
        this.openAuthenticationApp();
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


