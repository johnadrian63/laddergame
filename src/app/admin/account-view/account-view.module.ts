import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { AccountViewRouteModule } from "./account-view-route.module";
import { AccountViewComponent } from "./account-view.component";
import { AccountDetailViewComponent } from "./account-detail-view/account-detail-view.component";
import { AccountViewService } from "./account-view.service";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        RouterModule,
        AccountViewRouteModule,
    ],
    declarations: [
        AccountViewComponent,
        AccountDetailViewComponent,
    ],
    exports: [
        AccountViewComponent,
        AccountDetailViewComponent,
    ],
    providers: [
        AccountViewService,
    ],
})
export class AccountViewModule {}
