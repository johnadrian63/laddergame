import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { AccountViewRouteModule } from "./account-view-route.module";
import { AccountViewComponent } from "./account-view.component";
import { AccountDetailViewComponent } from "./account-detail-view/account-detail-view.component";
import { AccountDetailViewService } from "./account-detail-view/account-detail-view.service";
import { AccountPurchaseViewComponent } from "./account-purchase-view/account-purchase-view.component";
import { AccountPurchaseViewService } from "./account-purchase-view/account-purchase-view.service";
import { ChangePasswordModule } from "../../shared/change-password/change-password.module";
import { LoadingModule } from "../../shared/loading/loading.module";

@NgModule({
    imports: [
        NgbModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule,
        AccountViewRouteModule,
        ChangePasswordModule,
        LoadingModule,
    ],
    declarations: [
        AccountViewComponent,
        AccountDetailViewComponent,
        AccountPurchaseViewComponent
    ],
    exports: [
        AccountViewComponent,
        AccountDetailViewComponent,
        AccountPurchaseViewComponent
    ],
    providers: [
        AccountDetailViewService,
        AccountPurchaseViewService,
    ]
})
export class AccountViewModule {}
