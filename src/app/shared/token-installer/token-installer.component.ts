import * as _ from "lodash";
import { Component, ElementRef, ViewChild, Output, OnDestroy, EventEmitter } from "@angular/core";
import { IdentityService } from "../../model/site/identity.service";
import { Token } from "../../model/types/token";
import { TokenInstallerService } from "./token-installer.service";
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
                private tokenInstallerService: TokenInstallerService) {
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

    isInstalling(): boolean {
        return this.tokenInstallerService.isInstalling();
    }
}
