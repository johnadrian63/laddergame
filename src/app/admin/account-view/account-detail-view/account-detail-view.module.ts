import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { AccountDetailViewRouteModule } from "./account-detail-view-route.module";
import { AccountDetailViewComponent } from "./account-detail-view.component";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        RouterModule,
        AccountDetailViewRouteModule
    ],
    declarations: [
        AccountDetailViewComponent
    ],
    exports: [
        AccountDetailViewComponent
    ],
})
export class AccountDetailViewModule {}
