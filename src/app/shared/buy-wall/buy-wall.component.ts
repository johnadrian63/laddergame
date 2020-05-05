import { Component, ElementRef, ViewChild } from "@angular/core";
import { Router } from "@angular/router";
import { NgbModal, NgbModalRef, NgbModalOptions, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";

@Component({
    selector: "app-buy-wall",
    templateUrl: "./buy-wall.component.html",
    styleUrls: [
        "./buy-wall.component.scss"
    ]
})
export class BuyWallComponent {
    constructor(private router: Router,
                private modalService: NgbModal) {
    }

    buyToken(): void {
        this.router.navigate(["/purchase"]);
        this.modalService.dismissAll();
    }
}
