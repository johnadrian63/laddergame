import * as _ from "lodash";
import * as moment from "moment";
import { 
    Component, 
    ElementRef, 
    ViewChild, OnInit
 } from "@angular/core";
import { IdentityService } from "../../../model/site/identity.service";
import { Token } from "../../../model/types/token";
import { AccountPurchaseViewService } from "./account-purchase-view.service";
import { HttpErrorResponseState } from "../../../core/handler/http-error-response-state";

@Component({
    selector: "app-account-purchase-view",
    templateUrl: "./account-purchase-view.component.html",
    styleUrls: [
        "./account-purchase-view.component.scss"
    ]
})
export class AccountPurchaseViewComponent {
    private tokens: Token[];
    constructor(private identityService: IdentityService,
                private accountPurchaseViewService: AccountPurchaseViewService) {
    }


    ngOnInit() {
        this.initialize();
    }

    isLoading(): boolean {
        return this.accountPurchaseViewService.isLoading();
    }

    isInitialized(): boolean {
        return this.accountPurchaseViewService.isInitialized();
    }

    private initialize(): void {
        this.accountPurchaseViewService.initialize()
            .subscribe((tokens: Token[]) => {
            });
    }

    getTokenListHistory(): Token[] {
        return this.accountPurchaseViewService.getTokenListHistory();
    }

    hasTokenList(): boolean {
        return this.accountPurchaseViewService.hasTokenList();
    }

    hasError(): boolean {
        return this.accountPurchaseViewService.hasError();
    }

    getError(): HttpErrorResponseState {
        return this.accountPurchaseViewService.getError();
    }

    getDateString(date: string): string {
        return moment(date).format("MM/DD/YYYY");
    }
}
