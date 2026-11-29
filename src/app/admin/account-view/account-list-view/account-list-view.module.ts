import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { AccountListViewRouteModule } from "./account-list-view-route.module";
import { AccountListViewComponent } from "./account-list-view.component";
import { AccountListViewService } from "./account-list-view.service";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        RouterModule,
        AccountListViewRouteModule
    ],
    declarations: [
        AccountListViewComponent
    ],
    exports: [
        AccountListViewComponent
    ],
    providers: [
        AccountListViewService
    ],
})
export class AccountListViewModule {}
