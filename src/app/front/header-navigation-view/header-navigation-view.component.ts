import { Component, ElementRef, ViewChild } from "@angular/core";
import { NgbModal, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
@Component({
    selector: "app-header-navigation-view",
    templateUrl: "./header-navigation-view.component.html",
    styleUrls: [
        "./header-navigation-view.component.scss"
    ]
})
export class HeaderNavigationViewComponent {
    @ViewChild("authenticationAppContent", {static: false}) authenticationAppContent: NgbModal;
    private navCanvasOpen: boolean = false;
    constructor(private modalService: NgbModal) {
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


