import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { DashboardViewRouteModule } from "./dashboard-view-route.module";
import { DashboardViewComponent } from "./dashboard-view.component";
import { DashboardViewService } from "./dashboard-view.service";
import { AccountListViewModule } from "../account-view/account-list-view/account-list-view.module";

@NgModule({
    imports: [
        NgbModule,
        FormsModule,
        CommonModule,
        DashboardViewRouteModule,
        AccountListViewModule
    ],
    declarations: [
        DashboardViewComponent
    ],
    exports: [
        DashboardViewComponent
    ],
    providers: [
        DashboardViewService
    ],
})
export class DashboardViewModule {}
