import { Component, ElementRef, ViewChild, OnDestroy } from "@angular/core";
import { IdentityService } from "../../model/site/identity.service";
import { TokenInstallerService } from "./token-installer.service";
@Component({
    selector: "app-token-installer",
    templateUrl: "./token-installer.component.html",
    styleUrls: [
        "./token-installer.component.scss"
    ]
})
export class TokenInstallerComponent {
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
        this.tokenInstallerService.setInstalling(true);
    }

    isInstalling(): boolean {
        return this.tokenInstallerService.isInstalling();
    }
}
