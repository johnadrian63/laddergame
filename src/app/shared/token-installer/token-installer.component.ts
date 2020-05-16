import * as _ from "lodash";
import { Component, ElementRef, ViewChild, Output, OnDestroy, EventEmitter } from "@angular/core";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { IdentityService } from "../../model/site/identity.service";
import { Token } from "../../model/types/token";
import { TokenInstallerService } from "./token-installer.service";
import { HttpErrorResponseState } from "../../core/handler/http-error-response-state";

@Component({
    selector: "app-token-installer",
    templateUrl: "./token-installer.component.html",
    styleUrls: [
        "./token-installer.component.scss"
    ]
})
export class TokenInstallerComponent {
    @Output() onClaimed: EventEmitter<Token> = new EventEmitter<Token>();
    constructor(private identityService: IdentityService,
                private tokenInstallerService: TokenInstallerService,
                private modalService: NgbModal) {
    }

    ngOnDestroy() {
        this.tokenInstallerService.reset();
    }

    getFirstName(): string | undefined {
        return this.identityService.getFirstName();
    }

    claim(): void {
        const params = {
            accountId: this.identityService.getAccountId(),
            accessCode: "G6fAupi6uB"
        };
        this.tokenInstallerService.purchaseAccessCode(params)
            .subscribe((token) => {
                this.onClaimed.emit(token);
            });
    }

    close(): void {
        this.modalService.dismissAll();
    }

    isInstalling(): boolean {
        return this.tokenInstallerService.isInstalling();
    }

    hasError(): boolean {
        return this.tokenInstallerService.hasError();
    }

    getError(): HttpErrorResponseState {
        return this.tokenInstallerService.getError();
    }
}



