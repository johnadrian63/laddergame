import * as _ from "lodash";
import { 
    Component, 
    ElementRef, 
    ViewChild,
    OnDestroy 
} from "@angular/core";
import { IdentityService } from "../../../model/site/identity.service";
import { Account } from "../../../model/types/account";
import { AccountDetailViewService } from "./account-detail-view.service";
@Component({
    selector: "app-account-detail-view",
    templateUrl: "./account-detail-view.component.html",
    styleUrls: [
        "./account-detail-view.component.scss"
    ]
})
export class AccountDetailViewComponent implements OnDestroy {
    constructor(private accountDetailViewService: AccountDetailViewService) {
    }

    ngOnDestroy() {
        this.accountDetailViewService.reset();
    }

    getIdentity(): Account {
        return this.accountDetailViewService.getIdentity();
    }


    setEdit(): void {
        this.accountDetailViewService.setEdit(true);
    }

    isEdit(): boolean {
        return this.accountDetailViewService.isEdit();
    }

    isLoading(): boolean {
        return this.accountDetailViewService.isLoading();
    }

    save(): void {
        this.accountDetailViewService.save();
    }
}
