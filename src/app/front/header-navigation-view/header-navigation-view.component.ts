import * as _ from "lodash";
import { Component, ElementRef, ViewChild, OnInit, OnDestroy } from "@angular/core";
import { finalize, map, take } from "rxjs/operators";
import { Router, ActivatedRoute, NavigationEnd, RouterEvent } from "@angular/router";
import { NgbModal, NgbModalRef, NgbModalOptions, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { ContentRungModelService } from "../../model/content/content-rung-model.service";
import { ContentTokenStateService } from "../../model/content/content-token-state.service";
import { ContentPurchaseTokenModelService } from "../../model/content/content-purchase-token-model.service";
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
export class HeaderNavigationViewComponent implements OnInit, OnDestroy {
    @ViewChild("authenticationAppContent", {static: false}) authenticationAppContent: NgbModal;
    @ViewChild("claimTokenContent", {static: false}) claimTokenContent: NgbModal;
    @ViewChild("tokenListViewerContent", {static: false}) tokenListViewerContent: NgbModal;
    private navCanvasOpen: boolean = false;
    private authType = AuthenticationAppService.AUTH_TYPE_LOGIN;
    private authenticationModalRef: NgbModalRef;
    private claimTokenModalRef: NgbModalRef;
    private tokenListViewerModalRef: NgbModalRef;
    constructor(private modalService: NgbModal,
                private identityService: IdentityService,
                private contentRungModelService: ContentRungModelService,
                private contentPurchaseTokenModelService: ContentPurchaseTokenModelService,
                private contentTokenStateService: ContentTokenStateService,
                private authenticationAppService: AuthenticationAppService,
                private route: ActivatedRoute,
                private router: Router) {
    }

    ngOnInit() {
        this.initialize();
        this.initializeSubscribers();
    }

    ngOnDestroy() {
    }

    private initialize(): void {
    }
    
    private initializeIdentityCalls(): void {
        if (!this.identityService.hasIdentity()) {
            return;
        }

        this.initializeTokens();
    }

    private initializeTokens(): void {
        const params = {
            accountId: this.getAccountId()
        };
        this.contentTokenStateService
            .initializeTokenListHistoryCount(params)
            .subscribe((tokenListHistoryCount) => {
            });

    }

    private initializeSubscribers(): void {
        this.identityService
            .getObservable(IdentityService.EVENT_IDENTITY_UPDATE)
            .subscribe((identity) => {
                this.initializeIdentityCalls();
            });
    }

    hasToken(): boolean {
        return this.contentTokenStateService.hasToken();
    }

    getTotalRemainingTokens(): number {
        return this.contentTokenStateService.getTotalRemainingTokens();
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

    getAccountId(): number {
        return this.identityService.getAccountId();
    }

    isTokenListHistoryCountInitialized(): boolean {
        return this.contentTokenStateService.isTokenListHistoryCountInitialized();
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

    isAuthTypeRegister(): boolean {
        return this.getAuthType() == AuthenticationAppService.AUTH_TYPE_REGISTER;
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
        this.authenticationModalRef = this.modalService.open(this.authenticationAppContent);
    }

    openClaimToken(): void {
        this.claimTokenModalRef = this.modalService.open(this.claimTokenContent, {
            centered: true
        });
    }

    openTokenListViewer(): void {
        this.tokenListViewerModalRef = this.modalService.open(this.tokenListViewerContent, {
            centered: true
        });
    }

    onClaimed(): void {
        this.initializeTokens();
        this.closeClaimTokenModal();
    }

    closeAuthenticationModal(): void {
        if (!this.authenticationModalRef) {
            return;
        }
        this.authenticationModalRef.close();
    }

    closeClaimTokenModal(): void {
        if (!this.claimTokenModalRef) {
            return;
        }
        this.claimTokenModalRef.close();
    }

    closeTokenListViewerModal(): void {
        if (!this.tokenListViewerModalRef) {
            return;
        }
        this.tokenListViewerModalRef.close();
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
        this.contentPurchaseTokenModelService.deleteCache();
        if (!authenticated) {
            return;
        }
        
        if (this.authenticationAppService.isAuthTypeRegister()) {
            this.openClaimToken();
        }
        this.closeAuthenticationModal();
        this.identityService.initialize()
            .subscribe();
        this.router.navigate(["/play/list"]);
    }
}


